// Calculate current and best streak
export const calculateStreak = (habit, completions) => {
  const completedDates = completions
    .filter((item) => item.isCompleted)
    .map((item) => item.date);

  const uniqueDates = [...new Set(completedDates)].sort();

  const isScheduledDay = (date) => {
    if (habit.frequency === "daily") {
      return true;
    }

    const dayName = new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      { weekday: "long" }
    );

    return habit.selectedDays.includes(dayName);
  };

  const checkDate = (date) => {
    return uniqueDates.includes(date);
  };

  let bestStreak = 0;
  let currentStreak = 0;
  let tempStreak = 0;

  const today = new Date();

  // Calculate best streak
  const startDate = new Date(uniqueDates[0] || today);

  for (
    let date = new Date(startDate);
    date <= today;
    date.setDate(date.getDate() + 1)
  ) {
    const dateString = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");

    if (!isScheduledDay(dateString)) {
      continue;
    }

    if (checkDate(dateString)) {
      tempStreak++;
      bestStreak = Math.max(bestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }

  // Calculate current streak
  const currentDate = new Date(today);

  if (
    isScheduledDay(currentDate.toISOString().split("T")[0]) &&
    !checkDate(currentDate.toISOString().split("T")[0])
  ) {
    currentDate.setDate(currentDate.getDate() - 1);
  }

  while (true) {
    const dateString = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0")
    ].join("-");

    if (!isScheduledDay(dateString)) {
      currentDate.setDate(currentDate.getDate() - 1);
      continue;
    }

    if (checkDate(dateString)) {
      currentStreak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return {
    currentStreak,
    bestStreak
  };
};