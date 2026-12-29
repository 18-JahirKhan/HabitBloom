function Header() {
  return (
    <header className="w-full bg-white border-b border-purple-100 px-6 py-4 flex items-center justify-between">

      {/* Logo Section */}
      <div className="flex items-center gap-3">

        <div className="w-11 h-11 rounded-2xl bg-purple-100 flex items-center justify-center text-2xl">
          🌸
        </div>

        <div>
          <h1 className="text-2xl font-bold text-purple-700">
            HabitBloom
          </h1>

          <p className="text-xs text-gray-400">
            Grow a little every day
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Welcome Message */}
        <div className="hidden sm:block text-right">
          <h3 className="text-sm font-semibold text-gray-800">
            Welcome Back! 👋
          </h3>

          <p className="text-xs text-gray-400">
            Keep growing every day.
          </p>
        </div>

        {/* Notification */}
        <button className="w-10 h-10 rounded-full bg-purple-50 hover:bg-purple-100 flex items-center justify-center">
          🔔
        </button>

        {/* Profile */}
        <div className="w-11 h-11 rounded-full bg-purple-200 border-2 border-purple-300 flex items-center justify-center text-xl cursor-pointer">
          👤
        </div>

      </div>

    </header>
  );
}

export default Header;