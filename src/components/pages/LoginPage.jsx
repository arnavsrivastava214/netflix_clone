import React, { useState } from "react";
import { loginUser } from "../../services/AuthApi";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Film,
} from "lucide-react";

const LoginPage = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const getInputValue = async () => {
    try {

      if (!email || !password) {
        return alert("Please fill all fields");
      }

      setLoading(true);

      let obj = {
        email: email,
        password: password,
      };

      const data = await loginUser(obj);

      console.log(data);

      if (data?.data?.status === 200) {
        alert("Login Success 🚀");
      }

    } catch (error) {

      console.log(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Something went wrong");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center overflow-hidden bg-black px-4">
      
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full top-[-120px] left-[-100px]" />

      <div className="absolute w-[450px] h-[450px] bg-cyan-500/20 blur-[140px] rounded-full bottom-[-120px] right-[-80px]" />

      {/* Login Card */}
      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-[0_0_60px_rgba(255,255,255,0.08)] overflow-hidden">
        
        {/* Top Gradient */}
        <div className="h-2 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500" />

        <div className="p-8">
          
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center shadow-lg shadow-pink-500/40">
              <Film className="text-white" size={38} />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-5xl font-black bg-gradient-to-r from-pink-500 via-red-500 to-orange-400 bg-clip-text text-transparent">
              Welcome Back
            </h1>

            <p className="text-gray-400 mt-4">
              Login to continue your movie journey 🍿
            </p>
          </div>

          {/* Form */}
          <div className="mt-10 space-y-6">
            
            {/* Email */}
            <div>
              <label className="text-gray-300 text-sm font-semibold">
                Email Address
              </label>

              <div className="flex items-center mt-2 bg-gray-900/80 border border-gray-700 rounded-2xl px-4 focus-within:border-pink-500 transition">
                <Mail className="text-gray-400" size={20} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                  className="w-full bg-transparent outline-none px-3 py-4 text-white placeholder-gray-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-300 text-sm font-semibold">
                Password
              </label>

              <div className="flex items-center mt-2 bg-gray-900/80 border border-gray-700 rounded-2xl px-4 focus-within:border-pink-500 transition">
                <Lock className="text-gray-400" size={20} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  className="w-full bg-transparent outline-none px-3 py-4 text-white placeholder-gray-500"
                />

                <button
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="text-gray-400 hover:text-white transition"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <p className="text-sm text-pink-400 hover:text-pink-300 cursor-pointer transition">
                Forgot Password?
              </p>
            </div>

            {/* Submit Button */}
            <button
              onClick={getInputValue}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-bold text-lg hover:scale-[1.02] active:scale-95 transition duration-300 shadow-xl shadow-pink-500/30 disabled:opacity-60"
            >
              {loading ? "Please Wait..." : "Login Account"}
            </button>
          </div>

          {/* Bottom */}
          <div className="mt-8 text-center">
            <p className="text-gray-400">
              Don’t have an account?{" "}
              <span className="text-pink-400 cursor-pointer hover:text-pink-300">
                Register Now
              </span>
            </p>
          </div>

          {/* Security */}
          <div className="flex items-center justify-center gap-2 mt-8 text-gray-500 text-sm">
            <ShieldCheck size={16} />
            Secured Authentication System
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;