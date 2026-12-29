import express from "express";

import {
  addHabit,
  getHabits,
  updateHabit,
  deleteHabit
} from "../controllers/habitController.js";

const router = express.Router();

// Add new habit
router.post("/", addHabit);

// Get all habits
router.get("/", getHabits);

// Update habit
router.put("/:id", updateHabit);

// Delete habit
router.delete("/:id", deleteHabit);

export default router;