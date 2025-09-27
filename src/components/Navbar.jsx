import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 shadow-xl fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-white bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-200 to-white animate-pulse">
          IELTS Institute
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-semibold">
          {["Home", "About", "Courses", "Testimonials", "FAQ", "Contact"].map((item) => (
            <li key={item}>
              <a
                href="#"
                className="relative group px-1 py-1 hover:text-yellow-200 transition-colors duration-300"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-200 transition-all group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden bg-gradient-to-b from-orange-400 via-pink-500 to-purple-600 shadow-lg transition-all duration-500 overflow-hidden ${
          open ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <ul className="space-y-3 text-white font-semibold px-6">
          {["Home", "About", "Courses", "Testimonials", "FAQ", "Contact"].map((item) => (
            <li key={item}>
              <a href="#" className="block hover:text-yellow-200 transition-colors duration-300">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
