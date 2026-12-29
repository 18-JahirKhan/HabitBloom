import express from "express";

import {
  completeHabit,
  getCompletions,
  undoCompletion
} from "../controllers/completionController.js";

const router = express.Router();

// Complete a habit
router.post("/", completeHabit);

// Get all completion records
router.get("/", getCompletions);

// Undo habit completion
router.put("/undo", undoCompletion);

export default router;