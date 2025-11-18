const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  duration: { type: String, required: true },
  status: { type: String, default: "pending" },
  dateAdded: { type: Date, default: new Date() }
});

module.exports = mongoose.model("Workout", workoutSchema);
