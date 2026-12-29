import express from "express";

import {
  getHabitStats
} from "../controllers/statsController.js";

const router = express.Router();

// Get habit statistics
router.get("/", getHabitStats);

export default router;