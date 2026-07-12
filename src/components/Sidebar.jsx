import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  ChevronRight,
  User,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    name: "Customers",
    path: "/customers",
    icon: Users,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: FileText,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Sidebar({ collapsed, setCollapsed }) {  const [user, setUser] = useState({
    name: "User",
    role: "Administrator",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("settings"));

    if (saved) {
      setUser({
        name: saved.name || "User",
        role: saved.role || "Administrator",
      });
    }
  }, []);

  const initials = user.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <aside
      className={`${
        collapsed ? "w-24" : "w-72"
      } bg-slate-900 border-r border-slate-800 h-screen flex flex-col transition-all duration-300`}
    >
      {/* Navigation */}

      <div className="flex-1 px-4 py-8">

<div
  className={`flex items-center ${
    collapsed ? "justify-center" : "justify-between"
  } mb-6 px-3`}
>

  {!collapsed && (
    <h2 className="text-xs uppercase tracking-widest text-slate-500">
      Main Menu
    </h2>
  )}

  <button
    onClick={() => setCollapsed(!collapsed)}
    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition"
  >
    {collapsed ? "☰" : "<"}
  </button>

</div>

        <div className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center ${
                    collapsed
                      ? "justify-center"
                      : "justify-between"
                  } px-4 py-3 rounded-xl transition-all duration-300 group

                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <div
                  className={`flex items-center ${
                    collapsed ? "" : "gap-4"
                  }`}
                >
                  <Icon size={20} />

                  {!collapsed && (
                    <span className="font-medium">
                      {item.name}
                    </span>
                  )}
                </div>

                {!collapsed && (
                  <ChevronRight
                    size={16}
                    className="opacity-40 group-hover:translate-x-1 transition"
                  />
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* User Card */}

      <div className="border-t border-slate-800 p-4">

        {collapsed ? (

          <div className="flex justify-center">

            <div className="w-12 h-12 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">

              {initials}

            </div>

          </div>

        ) : (

          <div className="bg-slate-800 rounded-2xl p-4">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">

                {initials}

              </div>

              <div>

                <h3 className="text-white font-semibold">

                  {user.name}

                </h3>

                <p className="text-slate-400 text-sm">

                  {user.role}

                </p>

              </div>

            </div>

          </div>

        )}

      </div>
    </aside>
  );
}

export default Sidebar;