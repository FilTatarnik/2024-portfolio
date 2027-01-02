import React from "react";
import { Link } from "react-scroll";

const LandingPage = () => (
  <section
    id="home"
    className="min-h-screen flex items-center justify-center bg-universal-800  text-white p-4 md:p-8 w-full shadow-[0_4px_15px_rgba(0,0,0,0.6)] relative z-10"
  >
    <div className="text-center max-w-xl mx-auto">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in-down">
        Filip Tatarnik
      </h1>
      <p className="text-lg md:text-xl lg:text-2xl mb-8 animate-fade-in-up">
        Welcome to my personal website where I have a bunch of stuff I built, so I don't have to leave.

      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mt-8">
        <Link to="about" smooth={true} duration={500}>
          <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-universal-600 font-bold py-2 px-4 md:py-3 md:px-6 rounded-full transition-colors duration-300 border-2 border-universal-600 transform hover:scale-105 shadow-[0_4px_15px_rgba(0,0,0,0.15)] relative z-0">
            About Me
          </button>
        </Link>
        <Link to="projects" smooth={true} duration={500}>
          <button className="w-full sm:w-auto bg-universal-600 hover:bg-universal-700 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full transition-colors duration-300 transform hover:scale-105  shadow-[0_4px_15px_rgba(0,0,0,0.15)] relative z-0">
            View My Work
          </button>
        </Link>
      </div>
    </div>
  </section>
);

export default LandingPage;
