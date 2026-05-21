import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Info,
  Phone,
  Film,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-gray-800 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4">
        
        {/* Desktop Navbar */}
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            
            <div className="bg-gradient-to-r from-pink-500 to-red-500 p-3 rounded-2xl shadow-lg shadow-pink-500/30">
              <Film className="text-white" size={28} />
            </div>

            <div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
                MovieFlix
              </h1>

              <p className="text-xs text-gray-400">
                Unlimited Entertainment
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition font-semibold"
            >
              <Home size={18} />
              Home
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition font-semibold"
            >
              <Info size={18} />
              About
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition font-semibold"
            >
              <Phone size={18} />
              Contact
            </Link>

            {/* Auth Buttons */}
            <div className="flex items-center gap-4 ml-6">
              
              <Link to="/login">
                <button className="px-5 py-2 rounded-xl border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition duration-300 font-semibold">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 hover:opacity-90 transition duration-300 text-white font-semibold shadow-lg shadow-pink-500/30">
                  Register
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-6 bg-gray-900/80 backdrop-blur-lg border border-gray-800 rounded-3xl p-6 flex flex-col gap-6 animate-fadeIn">
            
            <Link
              to="/"
              className="flex items-center gap-3 text-lg text-gray-300 hover:text-pink-500 transition"
              onClick={() => setOpen(false)}
            >
              <Home size={20} />
              Home
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-3 text-lg text-gray-300 hover:text-pink-500 transition"
              onClick={() => setOpen(false)}
            >
              <Info size={20} />
              About
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-3 text-lg text-gray-300 hover:text-pink-500 transition"
              onClick={() => setOpen(false)}
            >
              <Phone size={20} />
              Contact
            </Link>

            {/* Mobile Buttons */}
            <div className="flex flex-col gap-4 pt-4 border-t border-gray-700">
              
              <Link to="/login">
                <button className="w-full py-3 rounded-xl border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition font-semibold">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white hover:opacity-90 transition font-semibold">
                  Register
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;