import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true
    },

    icon: {
      type: String
    },

    color: {
      type: String
    },

    frequency: {
      type: String,
      enum: ["daily", "weekly"],
      default: "daily"
    },

    selectedDays: {
      type: [String],
      default: []
    },

    isArchived: {
      type: Boolean,
      default: false
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  }
);

const Habit = mongoose.model("Habit", habitSchema);

export default Habit;