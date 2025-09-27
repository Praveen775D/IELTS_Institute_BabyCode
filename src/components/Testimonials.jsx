import React from "react";

export default function Testimonials() {
  const reviews = [
    { name: "Aarav", feedback: "Great coaching! I improved my IELTS score from 6.0 to 7.5 in just 2 months." },
    { name: "Sanya", feedback: "The teachers are supportive and provide lots of practice material." },
    { name: "Rahul", feedback: "Best IELTS coaching with personal attention. Highly recommend!" },
  ];

  return (
    <section className="py-12 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">What Our Students Say</h2>
      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
        {reviews.map((r, i) => (
          <div key={i} className="p-6 bg-white shadow-md rounded-lg">
            <p className="italic text-gray-700">"{r.feedback}"</p>
            <h3 className="mt-4 font-semibold text-gray-900">- {r.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

