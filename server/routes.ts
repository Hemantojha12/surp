import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Portfolio Routes
  app.get(api.portfolio.list.path, async (req, res) => {
    const items = await storage.getPortfolioItems();
    res.json(items);
  });

  app.get(api.portfolio.get.path, async (req, res) => {
    const item = await storage.getPortfolioItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }
    res.json(item);
  });

  // Booking Routes
  app.post(api.bookings.create.path, async (req, res) => {
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getPortfolioItems();
  if (existing.length === 0) {
    const seedItems = [
      {
        title: "Urban Shadows",
        description: "A study of light and shadow in the city.",
        category: "Portrait",
        imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "The Wedding Vow",
        description: "Capturing the moment of eternal promise.",
        category: "Wedding",
        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Mountain Mist",
        description: "Early morning in the Alps.",
        category: "Nature",
        imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Corporate Event 2024",
        description: "Highlights from the annual tech summit.",
        category: "Event",
        imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Cinematic Reel",
        description: "A showcase of our videography work.",
        category: "Videography",
        imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000",
      },
      {
        title: "Studio Noir",
        description: "Black and white studio portraits.",
        category: "Portrait",
        imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000",
      }
    ];

    for (const item of seedItems) {
      await storage.createPortfolioItem(item);
    }
    console.log("Seeded database with portfolio items.");
  }
}
