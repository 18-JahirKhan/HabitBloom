import mongoose from "mongoose";

const habitCompletionSchema = new mongoose.Schema(
  {
    habitId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Habit"
    },

    date: {
      type: String
    },

    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const HabitCompletion = mongoose.model(
  "HabitCompletion",
  habitCompletionSchema
);

export default HabitCompletion;