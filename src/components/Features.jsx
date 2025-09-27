import React from "react";
import { FaComments, FaClipboardList, FaRobot, FaUserTie } from "react-icons/fa"; // Icons

const features = [
  { title: "Speaking Practice", desc: "Improve fluency with mock speaking sessions.", icon: <FaComments size={30} className="text-white" /> },
  { title: "Mock Tests", desc: "Simulate real exam conditions with our tests.", icon: <FaClipboardList size={30} className="text-white" /> },
  { title: "AI Band Score", desc: "Instant feedback powered by AI tools.", icon: <FaRobot size={30} className="text-white" /> },
  { title: "Expert Guidance", desc: "Learn from certified IELTS trainers.", icon: <FaUserTie size={30} className="text-white" /> },
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-blue-50 to-purple-50">
      <h2 className="text-4xl font-extrabold text-center mb-14 text-blue-700">
        Our Amazing Features
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="relative p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 mb-6">
              {f.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
            <span className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-300 to-blue-300 rounded-full -z-10 opacity-20 transform rotate-45"></span>
          </div>
        ))}
      </div>
    </section>
  );
}
