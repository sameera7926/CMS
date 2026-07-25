import React from "react";
import {
  Search,
  Bell,
  UserCircle,
  LogOut,
} from "lucide-react";

const Header = ({ role, logout }) => {

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (

    <header className="h-20 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between">

      {/* Left Side */}

      <div>

        <h1 className="text-3xl font-bold text-white capitalize">

          {role} Dashboard

        </h1>

        <p className="text-gray-400 text-sm mt-1">

          {today}

        </p>

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="relative">

          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 bg-slate-800 text-white rounded-xl py-2 pl-10 pr-4 outline-none border border-slate-700 focus:border-indigo-500"
          />

        </div>

        {/* Notification */}

        <button className="relative p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition">

          <Bell
            size={20}
            className="text-white"
          />

          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">

            3

          </span>

        </button>

        {/* Profile */}

        <div className="flex items-center gap-2">

          <UserCircle
            size={40}
            className="text-indigo-400"
          />

          <div>

            <h3 className="text-white font-semibold">

              Shaik Sameera

            </h3>

            <p className="text-gray-400 text-sm capitalize">

              {role}

            </p>

          </div>

        </div>

        {/* Logout */}

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </header>

  );

};

export default Header;