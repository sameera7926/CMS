import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  IndianRupee,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

const Navbar = () => {
  return (
    <div className="w-72 min-h-screen bg-white/10 backdrop-blur-xl border-r border-white/20 flex flex-col justify-between">

      {/* Logo */}
      <div>

        <div className="flex items-center gap-3 p-6 border-b border-white/20">

          <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
            <GraduationCap className="text-white" size={26} />
          </div>

          <div>
            <h1 className="text-white font-bold text-xl">
              CMS
            </h1>

            <p className="text-gray-300 text-sm">
              College Portal
            </p>
          </div>

        </div>

        {/* Menu */}

        <div className="mt-6 px-4">

          <ul className="space-y-3">

            <li className="flex items-center gap-3 bg-violet-600 text-white p-3 rounded-xl cursor-pointer">
              <LayoutDashboard size={20} />
              Dashboard
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <Users size={20} />
              Students
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <GraduationCap size={20} />
              Faculty
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <BookOpen size={20} />
              Courses
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <ClipboardCheck size={20} />
              Attendance
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <CalendarDays size={20} />
              Timetable
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <IndianRupee size={20} />
              Fees
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <FileText size={20} />
              Results
            </li>

            <li className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white duration-300 cursor-pointer">
              <Settings size={20} />
              Settings
            </li>

          </ul>

        </div>

      </div>

      {/* Logout */}

      <div className="p-5 border-t border-white/20">

        <button className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl duration-300">

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </div>
  );
};

export default Navbar;