import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDramaSchema, insertLikeSchema, insertWatchHistorySchema } from "@shared/schema";
import { readFileSync } from "fs";
import { join } from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.get("/api/dramas", async (req, res) => {
    try {
      const genre = req.query.genre as string | undefined;
      const dramas = await storage.getDramas(genre as any);
      res.json(dramas);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dramas" });
    }
  });

  app.get("/api/dramas/:id", async (req, res) => {
    try {
      const drama = await storage.getDrama(req.params.id);
      if (!drama) {
        return res.status(404).json({ error: "Drama not found" });
      }
      res.json(drama);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch drama" });
    }
  });

  app.get("/api/dramas/recommended/:id", async (req, res) => {
    try {
      const currentDrama = await storage.getDrama(req.params.id);
      if (!currentDrama) {
        return res.status(404).json({ error: "Drama not found" });
      }

      const allDramas = await storage.getDramas();
      const recommended = allDramas
        .filter((d) => d.id !== req.params.id && d.genre === currentDrama.genre)
        .slice(0, 5);
      
      res.json(recommended);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recommended dramas" });
    }
  });

  app.post("/api/dramas", async (req, res) => {
    try {
      const validatedData = insertDramaSchema.parse(req.body);
      const drama = await storage.createDrama(validatedData);
      res.status(201).json(drama);
    } catch (error) {
      res.status(400).json({ error: "Invalid drama data" });
    }
  });

  app.get("/api/watch-history", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default-user";
      const history = await storage.getWatchHistory(userId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch watch history" });
    }
  });

  app.post("/api/watch-history", async (req, res) => {
    try {
      const validatedData = insertWatchHistorySchema.parse(req.body);
      const history = await storage.createWatchHistory(validatedData);
      res.status(201).json(history);
    } catch (error) {
      res.status(400).json({ error: "Invalid watch history data" });
    }
  });

  app.get("/api/liked-dramas", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default-user";
      const likes = await storage.getLikesByUser(userId);
      
      const likedDramas = await Promise.all(
        likes.map(async (like) => {
          const drama = await storage.getDrama(like.dramaId);
          return drama;
        })
      );
      
      res.json(likedDramas.filter(Boolean));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch liked dramas" });
    }
  });

  app.post("/api/likes", async (req, res) => {
    try {
      const validatedData = insertLikeSchema.parse(req.body);
      
      const exists = await storage.checkLike(validatedData.userId, validatedData.dramaId);
      if (exists) {
        await storage.deleteLike(validatedData.userId, validatedData.dramaId);
        await storage.updateDramaLikes(validatedData.dramaId, false);
        return res.json({ liked: false });
      }
      
      const like = await storage.createLike(validatedData);
      await storage.updateDramaLikes(validatedData.dramaId, true);
      res.status(201).json({ liked: true, like });
    } catch (error) {
      res.status(400).json({ error: "Invalid like data" });
    }
  });

  app.get("/api/saved-dramas", async (_req, res) => {
    res.json([]);
  });

  app.get("/api/thumbnails/:type", async (req, res) => {
    try {
      const type = req.params.type;
      const thumbnailMap: Record<string, string> = {
        love: "Love_drama_thumbnail_1_cc438243.png",
        comedy: "Comedy_drama_thumbnail_65e06374.png",
        hustle: "Hustle_drama_thumbnail_e23efc59.png",
        spiritual: "Spiritual_drama_thumbnail_c94868cc.png",
        campus: "Campus_drama_thumbnail_d6d12984.png",
        village: "Village_drama_thumbnail_578067b1.png",
        romance: "Romance_drama_thumbnail_b618ec7f.png",
        spiritual2: "Juju_drama_thumbnail_23015484.png",
      };

      const filename = thumbnailMap[type];
      if (!filename) {
        return res.status(404).send("Thumbnail not found");
      }

      const imagePath = join(process.cwd(), "attached_assets", "generated_images", filename);
      const imageBuffer = readFileSync(imagePath);
      
      res.setHeader("Content-Type", "image/png");
      res.setHeader("Cache-Control", "public, max-age=31536000");
      res.send(imageBuffer);
    } catch (error) {
      console.error("Error serving thumbnail:", error);
      res.status(500).send("Failed to load thumbnail");
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
