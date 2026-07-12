import { useState } from "react";
import {
  Search,
  Bell,
  BarChart3,
} from "lucide-react";
import { useNotification } from "../context/NotificationContext";
function Navbar({ collapsed, setCollapsed }) {
const [showNotifications, setShowNotifications] = useState(false);

const {
  notifications,
  markAllRead,
} = useNotification();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="h-20 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between">

      {/* Left Section */}

      <div className="flex items-center gap-6">

        {/* Logo */}

        <div className="flex items-center gap-4">

          <div className="w-11 h-11 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">

            <BarChart3 className="text-white" size={22} />

          </div>

          <div>

            <h1 className="text-xl font-bold text-white">

              NexDash

            </h1>

            <p className="text-sm text-slate-400">

              Business Analytics

            </p>

          </div>

        </div>

      </div>

      {/* Search */}

      <div className="flex-1 flex justify-center px-10">

        <div className="relative w-full max-w-lg">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search customers, reports, analytics..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <span className="text-sm text-slate-400 whitespace-nowrap">

          {today}

        </span>

        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className="relative w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 transition flex items-center justify-center text-white"
          >

            <Bell size={20} />

            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500"></span>

          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-4 w-96 bg-white rounded-2xl shadow-2xl border overflow-hidden z-50">

              <div className="px-6 py-4 border-b bg-gray-50">

                <div className="flex justify-between items-center">

                  <h3 className="font-bold text-lg text-slate-800">

                    Notifications

                  </h3>

                  <span className="text-xs bg-indigo-600 text-white px-2 py-1 rounded-full">

                  {notifications.filter(n => !n.read).length} New 

                  </span>

                </div>

              </div>

            <div className="max-h-80 overflow-y-auto">

  {notifications.length === 0 ? (

    <div className="p-8 text-center text-gray-500">

      No notifications yet.

    </div>

  ) : (

    notifications.map((item) => (

      <div
        key={item.id}
        className={`px-6 py-4 border-b hover:bg-gray-50 transition ${
          !item.read ? "bg-indigo-50" : ""
        }`}
      >

        <h4 className="font-semibold text-slate-800">

          {item.title}

        </h4>

        <p className="text-sm text-gray-500 mt-1">

          {item.message}

        </p>

        <p className="text-xs text-gray-400 mt-2">

          {item.time}

        </p>

      </div>

    ))

  )}

</div>

<div className="border-t bg-gray-50 p-4">

    <button
        onClick={markAllRead}
        className="w-full py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
    >

        Mark all as read

    </button>

</div>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;