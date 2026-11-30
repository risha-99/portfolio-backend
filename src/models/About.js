const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    key: { type: String, default: "about", unique: true },
    eyebrow: { type: String, default: "About Me", trim: true },
    headingPrefix: { type: String, default: "", trim: true },
    headingAccent: { type: String, default: "", trim: true },
    bio: { type: String, default: "" },
    stats: [
      {
        value: { type: String, trim: true },
        label: { type: String, trim: true },
      },
    ],
    skills: [
      {
        category: { type: String, trim: true },
        items: [{ type: String, trim: true }],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("About", aboutSchema);
