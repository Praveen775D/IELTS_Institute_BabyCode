import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";   
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />          
      <Features />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
