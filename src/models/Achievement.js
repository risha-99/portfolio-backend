const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    label: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
    accent: { type: String, default: "from-[#8b5cf6]/20 to-[#22d3ee]/10", trim: true },
    border: { type: String, default: "hover:border-[#8b5cf6]/40", trim: true },
    glow: { type: String, default: "group-hover:bg-[#8b5cf6]/15", trim: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Achievement", achievementSchema);
