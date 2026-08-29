import React, { useState, useEffect } from 'react';
import logo from './assets/logo.svg'; // or .svg

const LandingPage: React.FC = () => {
  // --- SLIDER LOGIC ---
  const [currentSlide, setCurrentSlide] = useState(0);

  // Updated with professional high-res placeholder photography
  const slides = [
    {
      heading: "Empowering the Leaders of Tomorrow",
      subtext: "A global support network dedicated to students, youths, and children.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" // Diverse students
    },
    {
      heading: "Partnering with Parents",
      subtext: "Providing the transparency, tools, and community to help your children thrive.",
      image: "https://images.unsplash.com/photo-1536640712-4d4c36ef0e52?q=80&w=2070&auto=format&fit=crop" // Parent and child
    },
    {
      heading: "Healing and Guiding Society",
      subtext: "Connecting professional therapists with the next generation for robust mental wellness.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop" // Supportive professional/therapist
    }
  ];

  // Auto-play the slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Smooth scroll function for the navbar
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans scroll-smooth">
      
      {/* FIXED NAVIGATION BAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <img src={logo} alt="EduCreed Logo" className="h-10 w-auto" />
            <span className="text-2xl font-extrabold text-gray-900 tracking-tight">EduCreed</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <button onClick={() => scrollToSection('mission')} className="hover:text-blue-600 transition cursor-pointer">Mission</button>
            <button onClick={() => scrollToSection('vision')} className="hover:text-blue-600 transition cursor-pointer">Vision</button>
            <button onClick={() => scrollToSection('get-started')} className="hover:text-blue-600 transition cursor-pointer">Get Started</button>
          </div>

          {/* Auth Buttons */}
          <div className="flex gap-4">
            <button className="px-5 py-2 text-blue-600 font-bold hover:bg-blue-50 rounded-lg transition cursor-pointer">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* DYNAMIC HERO SLIDER WITH IMAGES */}
      <header className="relative pt-20 h-[85vh] flex items-center justify-center overflow-hidden bg-gray-900">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
            {/* Dark gradient overlay to make white text pop */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Text Content */}
            <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-2xl transform transition-transform duration-700 translate-y-0">
                  {slide.heading}
                </h1>
                <p className="mt-8 text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-lg">
                  {slide.subtext}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Navigation Dots */}
        <div className="absolute bottom-10 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentSlide ? 'bg-white scale-125 shadow-lg' : 'bg-white/50 hover:bg-white/90'
              }`}
            />
          ))}
        </div>
      </header>

      {/* MISSION & VISION SECTION */}
      <section id="mission" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          {/* Mission Card */}
          <div className="bg-gray-50 p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              To bridge the gap between education and mental wellness by creating a unified ecosystem where students, youths, and children are actively supported by their parents and guided by professional therapists. We aim to equip the next generation with the resilience needed to conquer tomorrow.
            </p>
          </div>

          {/* Vision Card */}
          <div id="vision" className="bg-gray-50 p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              A global society where no student feels isolated in their academic or personal journey. We envision a world where transparent support systems foster the holistic growth of every child, empowering them to become the visionary leaders of the future.
            </p>
          </div>
        </div>
      </section>

      {/* GET STARTED SECTION */}
      <section id="get-started" className="py-24 bg-gray-900 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Join the Ecosystem?</h2>
          <p className="text-xl text-gray-400 mb-12">
            Whether you are a student seeking guidance, a parent monitoring progress, or a therapist offering support, your dashboard awaits.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition transform hover:-translate-y-1 shadow-lg shadow-blue-900/50 cursor-pointer">
              Create an Account
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-gray-600 text-white font-bold rounded-xl hover:border-gray-400 transition cursor-pointer">
              Explore Features
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-gray-500 text-sm bg-gray-950 border-t border-gray-800">
        <p>© {new Date().getFullYear()} EduCreed. Shaping the leaders of tomorrow.</p>
      </footer>

    </div>
  );
};

export default LandingPage;