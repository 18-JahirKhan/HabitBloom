function Header() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="w-full bg-[#FFFEF8] border-b border-[#E8E6D9] px-5 md:px-8 py-4 flex items-center justify-between">

      {/* Logo and Brand */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#E8EEDC] flex items-center justify-center text-2xl">
          🌱
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#344C36] tracking-tight">
            HabitBloom
          </h1>

          <p className="text-xs text-[#788078]">
            Grow a little every day
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-6">

        {/* Welcome Message */}
        <div className="hidden sm:block text-right">
          <h2 className="text-sm font-semibold text-[#344C36]">
            Welcome Back! 👋
          </h2>

          <p className="text-xs text-[#788078] mt-1">
            {formattedDate}
          </p>
        </div>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="w-10 h-10 rounded-full bg-[#F1EBDD] hover:bg-[#E8EEDC] flex items-center justify-center text-lg transition"
        >
          🔔
        </button>

        {/* Profile */}
        <button
          type="button"
          aria-label="User profile"
          className="w-11 h-11 rounded-full bg-[#DCE8D1] border-2 border-[#A8BE91] flex items-center justify-center text-xl hover:scale-105 transition"
        >
          👤
        </button>

      </div>
    </header>
  );
}

export default Header;