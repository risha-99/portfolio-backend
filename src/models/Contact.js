const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    key: { type: String, default: "contact", unique: true },
    eyebrow: { type: String, default: "Get In Touch", trim: true },
    headingLine1: { type: String, default: "", trim: true },
    headingLine2: { type: String, default: "", trim: true },
    headingAccent: { type: String, default: "", trim: true },
    blurb: { type: String, default: "" },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    linkedinUrl: { type: String, default: "", trim: true },
    githubUrl: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    copyrightName: { type: String, default: "", trim: true },
    resumeUrl: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
