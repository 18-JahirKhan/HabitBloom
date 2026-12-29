import dotenv from "dotenv";dotenv.config();
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import habitRoutes from "./routes/habitRoutes.js";
import completionRoutes from "./routes/completionRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/habits", habitRoutes);
app.use("/api/completions", completionRoutes);
app.use("/api/stats", statsRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("HabitFlow Backend is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});