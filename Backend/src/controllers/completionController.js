import HabitCompletion from "../models/HabitCompletion.js";

// Mark habit as completed
export const completeHabit = async (req, res) => {
  try {
    const { habitId, date } = req.body;

    const existingCompletion = await HabitCompletion.findOne({
      habitId,
      date
    });

    if (existingCompletion) {
      existingCompletion.isCompleted = true;
      await existingCompletion.save();

      return res.status(200).json({
        message: "Habit marked as completed",
        completion: existingCompletion
      });
    }

    const newCompletion = new HabitCompletion({
      habitId,
      date,
      isCompleted: true
    });

    const savedCompletion = await newCompletion.save();

    res.status(201).json({
      message: "Habit completed successfully",
      completion: savedCompletion
    });
  } catch (error) {
    res.status(500).json({
      message: "Error completing habit",
      error: error.message
    });
  }
};

// Get all completion records
export const getCompletions = async (req, res) => {
  try {
    const completions = await HabitCompletion.find();

    res.status(200).json(completions);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching completions",
      error: error.message
    });
  }
};

// Mark habit as incomplete
export const undoCompletion = async (req, res) => {
  try {
    const { habitId, date } = req.body;

    const completion = await HabitCompletion.findOne({
      habitId,
      date
    });

    if (!completion) {
      return res.status(404).json({
        message: "Completion record not found"
      });
    }

    completion.isCompleted = false;
    await completion.save();

    res.status(200).json({
      message: "Habit marked as incomplete",
      completion
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating completion",
      error: error.message
    });
  }
};