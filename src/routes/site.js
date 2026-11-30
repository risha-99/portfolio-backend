const express = require("express");
const About = require("../models/About");
const Experience = require("../models/Experience");
const Contact = require("../models/Contact");
const Achievement = require("../models/Achievement");
const Section = require("../models/Section");

const router = express.Router();

router.get("/about", async (_req, res) => {
  try {
    const about = await About.findOne({ key: "about" });
    if (!about) {
      return res.status(404).json({ message: "About content not found" });
    }
    res.status(200).json({ about });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch about content" });
  }
});

router.get("/experiences", async (_req, res) => {
  try {
    const experiences = await Experience.find().sort({
      sortOrder: 1,
      createdAt: 1,
    });
    res.status(200).json({ experiences });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch experience" });
  }
});

router.get("/contact", async (_req, res) => {
  try {
    const contact = await Contact.findOne({ key: "contact" });
    if (!contact) {
      return res.status(404).json({ message: "Contact content not found" });
    }
    res.status(200).json({ contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch contact content" });
  }
});

router.get("/achievements", async (_req, res) => {
  try {
    const achievements = await Achievement.find().sort({
      sortOrder: 1,
      createdAt: 1,
    });
    res.status(200).json({ achievements });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch achievements" });
  }
});

router.get("/sections/:key", async (req, res) => {
  try {
    const section = await Section.findOne({ key: req.params.key });
    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }
    res.status(200).json({ section });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch section" });
  }
});

module.exports = router;
