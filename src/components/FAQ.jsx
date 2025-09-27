import React, { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "How long is the IELTS course?", a: "Our standard IELTS program runs for 8 weeks with flexible timings." },
    { q: "Do you provide mock tests?", a: "Yes, we provide weekly mock tests with feedback." },
    { q: "Can I join online?", a: "Yes, we offer both online and offline classes." },
  ];

  return (
    <section className="py-12 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">Frequently Asked Questions</h2>
      {faqs.map((faq, i) => (
        <div key={i} className="mb-4 border rounded-lg">
          <button
            className="w-full text-left px-4 py-3 font-semibold text-gray-800 flex justify-between items-center"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {faq.q}
            <span>{openIndex === i ? "−" : "+"}</span>
          </button>
          {openIndex === i && (
            <p className="px-4 pb-4 text-gray-600">{faq.a}</p>
          )}
        </div>
      ))}
    </section>
  );
}
