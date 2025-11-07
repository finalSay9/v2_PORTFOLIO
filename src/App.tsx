import { useEffect } from "react";
import AOS from "aos";
import Lottie from "lottie-react";
import developerAnimation from "./assets/animations/developer.json";
import "aos/dist/aos.css";
import Header from "./components/header";

export default function HeroSection() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  
  return (
    <div className="bg-gradient-to-br from-teal-400 via-teal-700 to-black min-h-screen">
      <Header />
      
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between pt-20 px-6 md:px-10">
        
        {/* Left Side - Text Content */}
        <div className="w-full md:w-1/2 space-y-6" data-aos="fade-right">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Hi, I'm <span className="text-teal-300">THE UNDERWORLD</span>
          </h1>
          <p className="text-xl md:text-2xl text-teal-100">
            Full Stack Developer
          </p>
          <p className="text-gray-200 leading-relaxed">
            I build modern, responsive web applications with clean code and beautiful design.
          </p>
          <div className="flex gap-4">
            <a 
              href="#contact" 
              className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition"
            >
              Get in Touch
            </a>
            <a 
              href="#projects" 
              className="px-6 py-3 border-2 border-teal-400 text-teal-300 rounded-lg hover:bg-teal-900/30 transition"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Right Side - Lottie Animation */}
        <div className="w-full md:w-1/2 flex items-center justify-center mt-10 md:mt-0" data-aos="fade-left">
          <Lottie 
            animationData={developerAnimation} 
            loop={true} 
            autoplay={true} 
            className="w-full h-auto max-w-lg"
          />
        </div>

      </section>
    </div>
  );
}