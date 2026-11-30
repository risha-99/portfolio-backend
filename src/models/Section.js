const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: ["projects", "experience", "achievements"],
    },
    eyebrow: { type: String, default: "", trim: true },
    heading: { type: String, default: "", trim: true },
    headingAccent: { type: String, default: "", trim: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Section", sectionSchema);
