import Habit from "../models/Habit.js";
import HabitCompletion from "../models/HabitCompletion.js";

// Get habit statistics
export const getHabitStats = async (req, res) => {
  try {
    const habits = await Habit.find({ isArchived: false });
    const completions = await HabitCompletion.find({
      isCompleted: true
    });

    const today = new Date();

    const getStats = (days) => {
      const startDate = new Date(today);
      startDate.setDate(today.getDate() - (days - 1));

      let totalHabits = 0;
      let completedHabits = 0;

      habits.forEach((habit) => {
        for (let i = 0; i < days; i++) {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + i);

          const dateString = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
          ].join("-");

          const dayName = date.toLocaleDateString("en-US", {
            weekday: "long"
          });

          const isScheduled =
            habit.frequency === "daily" ||
            habit.selectedDays.includes(dayName);

          if (isScheduled) {
            totalHabits++;

            const isCompleted = completions.some(
              (item) =>
                item.habitId.toString() === habit._id.toString() &&
                item.date === dateString
            );

            if (isCompleted) {
              completedHabits++;
            }
          }
        }
      });

      const percentage =
        totalHabits === 0
          ? 0
          : Math.round((completedHabits / totalHabits) * 100);

      return {
        totalHabits,
        completedHabits,
        percentage
      };
    };

    res.status(200).json({
      last7Days: getStats(7),
      last30Days: getStats(30)
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching statistics",
      error: error.message
    });
  }
};