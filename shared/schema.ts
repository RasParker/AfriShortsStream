import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  avatar: text("avatar"),
});

export const dramas = pgTable("dramas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  thumbnail: text("thumbnail").notNull(),
  videoUrl: text("video_url").notNull(),
  genre: text("genre").notNull(),
  duration: integer("duration").notNull(),
  likes: integer("likes").notNull().default(0),
  views: integer("views").notNull().default(0),
  episode: integer("episode").default(1),
  series: text("series"),
  isTrending: boolean("is_trending").default(false),
  isNew: boolean("is_new").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const watchHistory = pgTable("watch_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  dramaId: varchar("drama_id").notNull(),
  progress: integer("progress").notNull().default(0),
  completed: boolean("completed").default(false),
  watchedAt: timestamp("watched_at").defaultNow(),
});

export const likes = pgTable("likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  dramaId: varchar("drama_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertDramaSchema = createInsertSchema(dramas).omit({ id: true, createdAt: true });
export const insertWatchHistorySchema = createInsertSchema(watchHistory).omit({ id: true, watchedAt: true });
export const insertLikeSchema = createInsertSchema(likes).omit({ id: true, createdAt: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertDrama = z.infer<typeof insertDramaSchema>;
export type Drama = typeof dramas.$inferSelect;
export type InsertWatchHistory = z.infer<typeof insertWatchHistorySchema>;
export type WatchHistory = typeof watchHistory.$inferSelect;
export type InsertLike = z.infer<typeof insertLikeSchema>;
export type Like = typeof likes.$inferSelect;

export const genres = [
  "All",
  "Love",
  "Comedy",
  "Hustle",
  "Spiritual",
  "Campus",
  "Village"
] as const;

export type Genre = typeof genres[number];
