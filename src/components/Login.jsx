import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LogIn,
  UserPlus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const Login = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-4">
      
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-[150px] rounded-full top-[-120px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-[140px] rounded-full bottom-[-100px] right-[-80px]" />

      {/* Main Card */}
      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-[0_0_60px_rgba(255,255,255,0.08)] overflow-hidden">
        
        {/* Top Gradient */}
        <div className="h-2 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500" />

        <div className="p-8">
          
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center shadow-lg shadow-pink-500/40">
              <Sparkles className="text-white" size={38} />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-pink-500 via-red-500 to-orange-400 bg-clip-text text-transparent">
              MovieFlix
            </h1>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Stream unlimited movies & TV shows with premium experience
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-8">
            <div className="h-[1px] flex-1 bg-gray-700" />
            <span className="text-gray-500 text-sm">
              Continue With
            </span>
            <div className="h-[1px] flex-1 bg-gray-700" />
          </div>

          {/* Buttons */}
          <div className="space-y-5">
            
            {/* Login */}
            <Link to="/login">
              <button
                className={`group relative overflow-hidden w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all duration-300
                  
                ${
                  location.pathname === "/login"
                    ? "bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-xl shadow-pink-500/30 scale-[1.02]"
                    : "bg-gray-900/80 border border-gray-700 text-white hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/10"
                }`}
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300" />

                <LogIn size={22} className="relative z-10" />

                <span className="relative z-10">
                  Login Account
                </span>
              </button>
            </Link>

            {/* Register */}
            <Link to="/register">
              <button
                className={`group relative overflow-hidden w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all duration-300
                  
                ${
                  location.pathname === "/register"
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-xl shadow-cyan-500/30 scale-[1.02]"
                    : "bg-gray-900/80 border border-gray-700 text-white hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/10"
                }`}
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300" />

                <UserPlus size={22} className="relative z-10" />

                <span className="relative z-10">
                  Create Account
                </span>
              </button>
            </Link>
          </div>

          {/* Features */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
              <h2 className="text-2xl font-black text-pink-500">
                4K+
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Ultra HD Streaming
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
              <h2 className="text-2xl font-black text-cyan-400">
                24/7
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Entertainment
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-center gap-2 mt-8 text-gray-500 text-sm">
            <ShieldCheck size={16} />
            100% Secure Authentication
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;