const mongoose = require("mongoose");

const requirementSchema = new mongoose.Schema({
  eventName: String,
  eventType: String,
  date: String,
  location: String,
  venue: String,

  category: {
    type: String,
    enum: ["planner", "performer", "crew"]
  },

  details: {
    type: Object
  }

}, { timestamps: true });

module.exports = mongoose.model("Requirement", requirementSchema);
