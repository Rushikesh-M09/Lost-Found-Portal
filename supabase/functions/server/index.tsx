import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-a7c89b68/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all items
app.get("/make-server-a7c89b68/items", async (c) => {
  try {
    const items = await kv.getByPrefix("item:");
    return c.json({ items });
  } catch (error) {
    console.log("Error fetching items:", error);
    return c.json({ error: "Failed to fetch items", details: error.message }, 500);
  }
});

// Add a new item
app.post("/make-server-a7c89b68/items", async (c) => {
  try {
    const item = await c.req.json();
    const itemId = item.id || Date.now().toString();
    const itemWithId = { ...item, id: itemId };
    await kv.set(`item:${itemId}`, itemWithId);
    return c.json({ item: itemWithId });
  } catch (error) {
    console.log("Error adding item:", error);
    return c.json({ error: "Failed to add item", details: error.message }, 500);
  }
});

// Delete an item
app.delete("/make-server-a7c89b68/items/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`item:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Error deleting item:", error);
    return c.json({ error: "Failed to delete item", details: error.message }, 500);
  }
});

// User signup
app.post("/make-server-a7c89b68/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    // Check if user already exists
    const existingUser = await kv.get(`user:${email}`);
    if (existingUser) {
      return c.json({ error: "User already exists" }, 400);
    }

    // Store user (in production, hash the password!)
    const userData = { email, password, name };
    await kv.set(`user:${email}`, userData);

    return c.json({ success: true, name });
  } catch (error) {
    console.log("Error signing up user:", error);
    return c.json({ error: "Failed to sign up", details: error.message }, 500);
  }
});

// User login
app.post("/make-server-a7c89b68/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    // Get user from database
    const userData = await kv.get(`user:${email}`);
    if (!userData || userData.password !== password) {
      return c.json({ error: "Invalid email or password" }, 401);
    }

    return c.json({ success: true, name: userData.name });
  } catch (error) {
    console.log("Error logging in user:", error);
    return c.json({ error: "Failed to login", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);