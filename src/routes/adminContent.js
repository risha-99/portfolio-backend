const express = require("express");
const About = require("../models/About");
const Experience = require("../models/Experience");
const Contact = require("../models/Contact");
const Project = require("../models/Project");
const Achievement = require("../models/Achievement");
const Section = require("../models/Section");
const {
  aboutPayload,
  experiencePayload,
  contactPayload,
  sectionPayload,
  achievementPayload,
} = require("../lib/content");
const {
  achievementUpload,
  publicUploadPath,
  removeUploadFile,
} = require("../lib/uploads");

const router = express.Router();
const SECTION_KEYS = new Set(["projects", "experience", "achievements"]);

router.get("/summary", async (_req, res) => {
  try {
    const [projects, experiences, achievements, about, contact] =
      await Promise.all([
        Project.countDocuments(),
        Experience.countDocuments(),
        Achievement.countDocuments(),
        About.exists({ key: "about" }),
        Contact.exists({ key: "contact" }),
      ]);
    res.status(200).json({
      projects,
      experiences,
      achievements,
      hasAbout: Boolean(about),
      hasContact: Boolean(contact),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load dashboard summary" });
  }
});

router.get("/about", async (_req, res) => {
  try {
    const about =
      (await About.findOne({ key: "about" })) ||
      (await About.create({ key: "about" }));
    res.status(200).json({ about });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch about content" });
  }
});

router.put("/about", async (req, res) => {
  try {
    const about = await About.findOneAndUpdate(
      { key: "about" },
      { $set: aboutPayload(req.body) },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ about, message: "About content saved" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save about content" });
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

router.post("/experiences", async (req, res) => {
  try {
    if (!req.body?.title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    const experience = await Experience.create(experiencePayload(req.body));
    res.status(201).json({ experience, message: "Experience created" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create experience" });
  }
});

router.put("/experiences/:id", async (req, res) => {
  try {
    if (!req.body?.title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      experiencePayload(req.body),
      { new: true, runValidators: true }
    );
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.status(200).json({ experience, message: "Experience updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update experience" });
  }
});

router.delete("/experiences/:id", async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.status(200).json({ message: "Experience deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete experience" });
  }
});

router.get("/contact", async (_req, res) => {
  try {
    const contact =
      (await Contact.findOne({ key: "contact" })) ||
      (await Contact.create({ key: "contact" }));
    res.status(200).json({ contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch contact content" });
  }
});

router.put("/contact", async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      { key: "contact" },
      { $set: contactPayload(req.body) },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ contact, message: "Contact details saved" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save contact details" });
  }
});

router.get("/sections/:key", async (req, res) => {
  try {
    if (!SECTION_KEYS.has(req.params.key)) {
      return res.status(400).json({ message: "Invalid section key" });
    }
    const section =
      (await Section.findOne({ key: req.params.key })) ||
      (await Section.create({ key: req.params.key }));
    res.status(200).json({ section });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch section" });
  }
});

router.put("/sections/:key", async (req, res) => {
  try {
    if (!SECTION_KEYS.has(req.params.key)) {
      return res.status(400).json({ message: "Invalid section key" });
    }
    const section = await Section.findOneAndUpdate(
      { key: req.params.key },
      { $set: sectionPayload(req.body) },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ section, message: "Section saved" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save section" });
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

router.post(
  "/achievements",
  achievementUpload.single("image"),
  async (req, res) => {
    try {
      if (!req.body?.title?.trim()) {
        return res.status(400).json({ message: "Title is required" });
      }
      const payload = achievementPayload(req.body);
      if (req.file) {
        payload.image = publicUploadPath(req.file.filename);
      }
      const achievement = await Achievement.create(payload);
      res.status(201).json({ achievement, message: "Achievement created" });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: error.message || "Failed to create achievement",
      });
    }
  }
);

router.put(
  "/achievements/:id",
  achievementUpload.single("image"),
  async (req, res) => {
    try {
      if (!req.body?.title?.trim()) {
        return res.status(400).json({ message: "Title is required" });
      }
      const existing = await Achievement.findById(req.params.id);
      if (!existing) {
        return res.status(404).json({ message: "Achievement not found" });
      }

      const payload = achievementPayload(req.body, existing.toObject());
      if (req.file) {
        if (existing.image) removeUploadFile(existing.image);
        payload.image = publicUploadPath(req.file.filename);
      }

      const achievement = await Achievement.findByIdAndUpdate(
        req.params.id,
        payload,
        { new: true, runValidators: true }
      );
      res.status(200).json({ achievement, message: "Achievement updated" });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: error.message || "Failed to update achievement",
      });
    }
  }
);

router.delete("/achievements/:id", async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);
    if (!achievement) {
      return res.status(404).json({ message: "Achievement not found" });
    }
    if (achievement.image) removeUploadFile(achievement.image);
    res.status(200).json({ message: "Achievement deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete achievement" });
  }
});

module.exports = router;
