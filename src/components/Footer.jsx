import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white py-6 text-center">
      {/* Tagline / small message */}
      <p className="mb-2 text-sm md:text-base">Empowering your IELTS journey with expert guidance!</p>

      {/* Main copyright */}
      <p>&copy; {new Date().getFullYear()} IELTS Institute. All rights reserved.</p>

      {/* Links */}
      <div className="mt-2">
        <a href="#" className="mx-2 hover:underline">Privacy Policy</a> |
        <a href="#" className="mx-2 hover:underline">Contact Us</a>
      </div>

      {/* Social Icons */}
      <div className="mt-3 flex justify-center space-x-3">
        <a href="#" className="hover:text-yellow-300 transition">
          <FaFacebookF />
        </a>
        <a href="#" className="hover:text-yellow-300 transition">
          <FaTwitter />
        </a>
        <a href="#" className="hover:text-yellow-300 transition">
          <FaInstagram />
        </a>
      </div>
    </footer>
  );
}
