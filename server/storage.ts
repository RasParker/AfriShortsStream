import { 
  type User, 
  type InsertUser, 
  type Drama, 
  type InsertDrama,
  type WatchHistory,
  type InsertWatchHistory,
  type Like,
  type InsertLike,
  type Genre
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getDramas(genre?: Genre): Promise<Drama[]>;
  getDrama(id: string): Promise<Drama | undefined>;
  createDrama(drama: InsertDrama): Promise<Drama>;
  updateDramaLikes(id: string, increment: boolean): Promise<Drama | undefined>;
  
  getWatchHistory(userId: string): Promise<WatchHistory[]>;
  createWatchHistory(history: InsertWatchHistory): Promise<WatchHistory>;
  
  getLikesByUser(userId: string): Promise<Like[]>;
  createLike(like: InsertLike): Promise<Like>;
  deleteLike(userId: string, dramaId: string): Promise<boolean>;
  checkLike(userId: string, dramaId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private dramas: Map<string, Drama>;
  private watchHistory: Map<string, WatchHistory>;
  private likes: Map<string, Like>;

  constructor() {
    this.users = new Map();
    this.dramas = new Map();
    this.watchHistory = new Map();
    this.likes = new Map();
    this.seedData();
  }

  private seedData() {
    const mockDramas: InsertDrama[] = [
      {
        title: "When Love Finds You",
        description: "A young woman discovers unexpected love in the bustling streets of Accra. Will she follow her heart or her family's wishes?",
        thumbnail: "/api/thumbnails/love",
        videoUrl: "/videos/love.mp4",
        genre: "Love",
        duration: 95,
        likes: 12500,
        views: 145000,
        episode: 1,
        series: "Love in Accra",
        isTrending: true,
        isNew: true,
      },
      {
        title: "Market Mishap",
        description: "A hilarious mix-up at Makola Market leads to the funniest day of Kwame's life. You won't believe what happens next!",
        thumbnail: "/api/thumbnails/comedy",
        videoUrl: "/videos/comedy.mp4",
        genre: "Comedy",
        duration: 102,
        likes: 18300,
        views: 203000,
        isTrending: true,
        isNew: false,
      },
      {
        title: "The Hustle Chronicles",
        description: "From selling SIM cards to building an empire. One entrepreneur's journey from the streets to success.",
        thumbnail: "/api/thumbnails/hustle",
        videoUrl: "/videos/hustle.mp4",
        genre: "Hustle",
        duration: 110,
        likes: 15700,
        views: 178000,
        episode: 3,
        series: "Hustle Chronicles",
        isTrending: true,
        isNew: false,
      },
      {
        title: "When Juju Backfires",
        description: "A desperate man seeks spiritual help, but the juju has other plans. Tonight's drop you can't miss!",
        thumbnail: "/api/thumbnails/spiritual",
        videoUrl: "/videos/spiritual.mp4",
        genre: "Spiritual",
        duration: 118,
        likes: 22100,
        views: 267000,
        episode: 3,
        series: "Juju Tales",
        isTrending: true,
        isNew: true,
      },
      {
        title: "Campus Confessions",
        description: "University students navigate love, exams, and drama. Who will confess their feelings first?",
        thumbnail: "/api/thumbnails/campus",
        videoUrl: "/videos/campus.mp4",
        genre: "Campus",
        duration: 98,
        likes: 9800,
        views: 121000,
        episode: 2,
        series: "Campus Life",
        isNew: false,
        isTrending: false,
      },
      {
        title: "Village Secrets",
        description: "The elders gather to share ancient wisdom, but one secret threatens to tear the village apart.",
        thumbnail: "/api/thumbnails/village",
        videoUrl: "/videos/village.mp4",
        genre: "Village",
        duration: 115,
        likes: 14200,
        views: 156000,
        isNew: false,
        isTrending: false,
      },
      {
        title: "First Date Disaster",
        description: "Everything that could go wrong on a first date does. But sometimes disasters lead to beautiful beginnings.",
        thumbnail: "/api/thumbnails/romance",
        videoUrl: "/videos/romance.mp4",
        genre: "Love",
        duration: 105,
        likes: 11400,
        views: 134000,
        isNew: true,
        isTrending: false,
      },
      {
        title: "The Prayer Warrior",
        description: "When the village faces a spiritual crisis, one woman's faith becomes their only hope.",
        thumbnail: "/api/thumbnails/spiritual2",
        videoUrl: "/videos/spiritual2.mp4",
        genre: "Spiritual",
        duration: 120,
        likes: 19500,
        views: 198000,
        isNew: false,
        isTrending: true,
      },
    ];

    mockDramas.forEach((drama) => {
      const id = randomUUID();
      const fullDrama: Drama = {
        ...drama,
        id,
        createdAt: new Date(),
      };
      this.dramas.set(id, fullDrama);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, avatar: null };
    this.users.set(id, user);
    return user;
  }

  async getDramas(genre?: Genre): Promise<Drama[]> {
    let dramas = Array.from(this.dramas.values());
    
    if (genre && genre !== "All") {
      dramas = dramas.filter((d) => d.genre === genre);
    }
    
    return dramas.sort((a, b) => b.views - a.views);
  }

  async getDrama(id: string): Promise<Drama | undefined> {
    return this.dramas.get(id);
  }

  async createDrama(insertDrama: InsertDrama): Promise<Drama> {
    const id = randomUUID();
    const drama: Drama = {
      ...insertDrama,
      id,
      createdAt: new Date(),
    };
    this.dramas.set(id, drama);
    return drama;
  }

  async updateDramaLikes(id: string, increment: boolean): Promise<Drama | undefined> {
    const drama = this.dramas.get(id);
    if (!drama) return undefined;
    
    drama.likes += increment ? 1 : -1;
    this.dramas.set(id, drama);
    return drama;
  }

  async getWatchHistory(userId: string): Promise<WatchHistory[]> {
    return Array.from(this.watchHistory.values())
      .filter((h) => h.userId === userId)
      .sort((a, b) => new Date(b.watchedAt!).getTime() - new Date(a.watchedAt!).getTime());
  }

  async createWatchHistory(insertHistory: InsertWatchHistory): Promise<WatchHistory> {
    const id = randomUUID();
    const history: WatchHistory = {
      ...insertHistory,
      id,
      watchedAt: new Date(),
    };
    this.watchHistory.set(id, history);
    return history;
  }

  async getLikesByUser(userId: string): Promise<Like[]> {
    return Array.from(this.likes.values()).filter((l) => l.userId === userId);
  }

  async createLike(insertLike: InsertLike): Promise<Like> {
    const id = randomUUID();
    const like: Like = {
      ...insertLike,
      id,
      createdAt: new Date(),
    };
    this.likes.set(id, like);
    return like;
  }

  async deleteLike(userId: string, dramaId: string): Promise<boolean> {
    const like = Array.from(this.likes.values()).find(
      (l) => l.userId === userId && l.dramaId === dramaId
    );
    
    if (!like) return false;
    
    return this.likes.delete(like.id);
  }

  async checkLike(userId: string, dramaId: string): Promise<boolean> {
    return Array.from(this.likes.values()).some(
      (l) => l.userId === userId && l.dramaId === dramaId
    );
  }
}

export const storage = new MemStorage();
