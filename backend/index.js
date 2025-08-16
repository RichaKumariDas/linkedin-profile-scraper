const express = require("express");
const cors = require("cors");
const { sequelize, Profile } = require("./models"); // Sequelize + Model

const app = express();
const PORT = 3000;

// ========================
// Middleware
// ========================
app.use(cors());
app.use(express.json()); // replaces bodyParser.json()

// ========================
// Root test route
// ========================
app.get("/", (req, res) => {
  res.send("🚀 Backend is running");
});

// ========================
// POST: Save profile
// ========================
app.post("/profiles", async (req, res) => {
  try {
    const { name, url, about, bioLine, location, followerCount, connectionCount } = req.body;

    // Basic validation
    if (!name || !url) {
      return res.status(400).json({ error: "⚠️ Name and URL are required" });
    }

    const profile = await Profile.create({
      name,
      url,
      about,
      bioLine,
      location,
      followerCount,
      connectionCount,
    });

    console.log("✅ Profile saved:", profile.toJSON());
    res.status(201).json(profile);
  } catch (err) {
    console.error("❌ Error saving profile:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========================
// GET: Fetch all profiles
// ========================
app.get("/profiles", async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    console.log(`📦 Retrieved ${profiles.length} profiles`);
    res.status(200).json(profiles);
  } catch (err) {
    console.error("❌ Error fetching profiles:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========================
// GET: Fetch profile by ID
// ========================
app.get("/profiles/:id", async (req, res) => {
  try {
    const profile = await Profile.findByPk(req.params.id);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    res.json(profile);
  } catch (err) {
    console.error("❌ Error fetching profile:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ========================
// Start server + DB sync
// ========================
sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to sync DB:", err.message);
  });
