import React from "react";
import IELTS_B from "./IELTS_B.png";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-100 via-pink-100 to-yellow-100 py-24 px-6 md:px-16 overflow-hidden">
      
      {/* Background colorful circles */}
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-pink-300 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-300 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute top-10 right-1/3 w-40 h-40 bg-indigo-300 rounded-full opacity-20 animate-pulse-slow"></div>

      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
        
        {/* Text Section */}
        <div className="flex-1 md:pr-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 animate-fade-in">
            Achieve Your Dream IELTS Score
          </h1>
          <p className="text-gray-700 text-lg md:text-xl mb-8 animate-fade-in delay-200">
            Start your IELTS journey with expert guidance, personalized strategies, and fun learning.
          </p>
          <div className="flex justify-center md:justify-start">
            <button className="px-10 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-full shadow-xl hover:scale-105 hover:shadow-2xl transform transition-all duration-300 animate-bounce-slow">
              Get Started
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 flex justify-center md:pl-6 mt-12 md:mt-0">
          <img
            src={IELTS_B}
            alt="IELTS Banner"
            className="rounded-3xl shadow-2xl w-64 md:w-80 lg:w-96 transform hover:scale-105 transition-all duration-500 animate-float"
          />
        </div>

      </div>
    </section>
  );
}
