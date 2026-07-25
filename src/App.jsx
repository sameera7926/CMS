import React, { useState } from "react";

import Login from "./components/auth/Login";

import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";

import AdminDashboard from "./components/dashboard/AdminDashboard";
import StudentDashboard from "./components/dashboard/StudentDashboard";
import FacultyDashboard from "./components/dashboard/FacultyDashboard";

function App() {

  // null = not logged in
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  // Login Page
  if (!userRole) {
    return <Login handleLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-950">

      <Sidebar role={userRole} logout={handleLogout} />

      <div className="flex-1 flex flex-col">

        <Header role={userRole} logout={handleLogout} />

        <div className="flex-1 overflow-y-auto p-6">

          {userRole === "admin" && <AdminDashboard />}

          {userRole === "student" && <StudentDashboard />}

          {userRole === "faculty" && <FacultyDashboard />}

        </div>

      </div>

    </div>
  );
}

export default App;