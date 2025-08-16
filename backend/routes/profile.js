const express = require("express");
const router = express.Router();
const { Profile } = require("../models");  // Sequelize model


// GET /profiles → fetch all profiles
router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    res.json(profiles);
  } catch (err) {
    console.error(" Error fetching profiles:", err);
    res.status(500).json({ error: "Failed to fetch profiles" });
  }
});

// POST /profiles → insert profile data
router.post("/", async (req, res) => {
  try {
    console.log("Incoming profile data:", req.body);
    const profile = await Profile.create(req.body);
    res.status(201).json(profile);
  } catch (err) {
    console.error(" Error in /profiles:", err);
    res.status(500).json({ error: "Failed to save profile" });
  }
});

module.exports = router;




