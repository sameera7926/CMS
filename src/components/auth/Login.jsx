import React, { useState } from "react";
import { Eye, EyeOff, GraduationCap,Heart} from "lucide-react";

const Login = ({ handleLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [role, setRole] = useState("admin");

  const submitHandler = (e) => {
    e.preventDefault();

    // Later we'll validate with LocalStorage
    handleLogin(role);
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-black flex items-center justify-center">

      <div className="w-[420px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

        {/* Logo */}

        <div className="flex flex-col items-center mb-8">

          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center">

            <GraduationCap className="text-white" size={42} />

          </div>
          {/* <h1 className="flex items-center gap-2 text-white text-3xl font-bold">
  College CMS
  <Heart className="fill-red-500 text-red-500" size={24} />
</h1> */}//this is used for a heart shape using lucid react

          <h1 className="text-3xl text-white font-bold mt-4">
            College CMS
          </h1>

          <p className="text-gray-300 mt-2">
            Welcome Back
          </p>

        </div>

        <form onSubmit={submitHandler}>

          {/* Role */}

          <label className="text-gray-300">
            Login As
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full mt-2 mb-5 p-3 rounded-xl bg-slate-800 text-white outline-none"
          >
            <option value="admin">Admin</option>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
          </select>

          {/* Email */}

          <label className="text-gray-300">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full mt-2 mb-5 p-3 rounded-xl bg-slate-800 text-white outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}

          <label className="text-gray-300">
            Password
          </label>

          <div className="relative mt-2">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              className="w-full p-3 rounded-xl bg-slate-800 text-white outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-300"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>

          </div>

          {/* Button */}

          <button
            type="submit"
            className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 transition-all text-white py-3 rounded-xl font-semibold"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;