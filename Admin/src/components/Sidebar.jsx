import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Today", path: "/", icon: "🏠" },
    { name: "My Habits", path: "/habits", icon: "🌱" },
    { name: "Add Habit", path: "/add-habit", icon: "➕" },
    { name: "Statistics", path: "/stats", icon: "📊" },
    { name: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#344C36] text-white flex flex-col justify-between p-5">

      {/* Brand */}
      <div>
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-11 h-11 rounded-xl bg-[#8FAF75] flex items-center justify-center text-2xl">
            🌱
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight">
              HabitBloom
            </h2>

            <p className="text-xs text-[#C5D3B9]">
              Grow every day
            </p>
          </div>
        </div>

        {/* Navigation */}
        <p className="text-xs uppercase tracking-widest text-[#A8B99A] font-semibold px-4 mb-4">
          Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#8FAF75] text-[#263B29] shadow-md"
                    : "text-[#E3EBDD] hover:bg-[#49634A]"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Motivation Card */}
      <div className="bg-[#49634A] rounded-2xl p-4">
        <div className="text-2xl mb-2">🌿</div>

        <h3 className="font-semibold text-sm">
          Keep Growing!
        </h3>

        <p className="text-xs text-[#D0DDC7] mt-2 leading-relaxed">
          Small steps every day lead to beautiful changes.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;