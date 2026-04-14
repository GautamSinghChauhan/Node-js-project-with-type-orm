// Sabse pehle dotenv load karo taaki baaki files mein process.env kaam kare
require("dotenv").config();
require("reflect-metadata"); // TypeORM ke liye zaroori

const express = require("express");
const { AppDataSource } = require("./config/database");
const authRoutes = require("./modules/auth/auth.routes");
const postRoutes = require("./modules/post/post.routes");

const app = express();

// JSON body parse karne ke liye — bina iske req.body undefined aayega
app.use(express.json());

// Routes register karo
// Har auth route ka prefix /api/auth hoga
app.use("/api/auth", authRoutes);
// Har post route ka prefix /api/posts hoga
app.use("/api/posts", postRoutes);

// Health check — server chal raha hai confirm karne ke liye
app.get("/", (req, res) => {
  res.json({ message: "Hareli-New API Working 🚀" });
});

const PORT = process.env.PORT || 3000;

// Pehle database connect karo, phir server start karo
AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
    process.exit(1); // Server band karo agar DB connect na ho
  });