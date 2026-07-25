
import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  IndianRupee,
  FileText,
  Bell,
  Settings,
  User,
  Award,
  LogOut,
  HeartCrack,
} from "lucide-react";

const Sidebar = ({ role, logout }) => {
  const adminMenu = [
    { title: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { title: "Students", icon: <Users size={20} /> },
    { title: "Faculty", icon: <GraduationCap size={20} /> },
    { title: "Courses", icon: <BookOpen size={20} /> },
    { title: "Attendance", icon: <ClipboardCheck size={20} /> },
    { title: "Timetable", icon: <CalendarDays size={20} /> },
    { title: "Fees", icon: <IndianRupee size={20} /> },
    { title: "Results", icon: <FileText size={20} /> },
    { title: "Notices", icon: <Bell size={20} /> },
    { title: "Settings", icon: <Settings size={20} /> },
  ];

  const studentMenu = [
    { title: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { title: "Profile", icon: <User size={20} /> },
    { title: "Courses", icon: <BookOpen size={20} /> },
    { title: "Attendance", icon: <ClipboardCheck size={20} /> },
    { title: "Timetable", icon: <CalendarDays size={20} /> },
    { title: "Results", icon: <Award size={20} /> },
    { title: "Fees", icon: <IndianRupee size={20} /> },
    { title: "Notices", icon: <Bell size={20} /> },
  ];

  const facultyMenu = [
    { title: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { title: "Students", icon: <Users size={20} /> },
    { title: "Attendance", icon: <ClipboardCheck size={20} /> },
    { title: "Courses", icon: <BookOpen size={20} /> },
    { title: "Marks", icon: <Award size={20} /> },
    { title: "Timetable", icon: <CalendarDays size={20} /> },
    { title: "Notices", icon: <Bell size={20} /> },
  ];

  let menu = [];

  if (role === "admin") {
    menu = adminMenu;
  } else if (role === "student") {
    menu = studentMenu;
  } else {
    menu = facultyMenu;
  }

  return (
    <aside className="w-72 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col justify-between">

      {/* Logo */}

      <div>

        <div className="h-20 flex items-center justify-center border-b border-slate-800">

          <div className="text-center">

            <h1 className="text-3xl">🎓</h1>

            <h2 className="text-white font-bold text-xl">
              College CMS
            </h2>

          </div>

        </div>

        {/* Menu */}

        <div className="mt-6 px-4">

          {menu.map((item, index) => (

            <button
              key={index}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all duration-300 ${
                index === 0
                  ? "bg-indigo-600 text-white"
                  : "text-gray-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.icon}

              <span>{item.title}</span>

            </button>

          ))}

        </div>

      </div>

      {/* Bottom */}

      <div className="p-5 border-t border-slate-800">

        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex justify-center items-center gap-2"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;