import Habit from "../models/Habit.js";

// Add new habit
export const addHabit = async (req, res) => {
  try {
    const newHabit = new Habit(req.body);

    const savedHabit = await newHabit.save();

    res.status(201).json({
      message: "Habit added successfully",
      habit: savedHabit
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding habit",
      error: error.message
    });
  }
};

// Get all habits
export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find();

    res.status(200).json(habits);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching habits",
      error: error.message
    });
  }
};

// Update habit
export const updateHabit = async (req, res) => {
  try {
    const updatedHabit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Habit updated successfully",
      habit: updatedHabit
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating habit",
      error: error.message
    });
  }
};

// Delete habit
export const deleteHabit = async (req, res) => {
  try {
    const deletedHabit = await Habit.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Habit deleted successfully",
      habit: deletedHabit
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting habit",
      error: error.message
    });
  }
};