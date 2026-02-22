import React from "react";
import { FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
        {/* Left Section - Logo / Name */}
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            AH NOOR
          </h2>
          <p className="text-gray-400 mt-2 text-sm leading-relaxed">
            Front-End Developer | React Enthusiast <br />
            Creating elegant, user-focused digital experiences.
          </p>
        </div>

        {/* Center Section - Navigation Links */}
        <div className="flex flex-col space-y-2 md:items-center">
          <a
            href="/"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            Home
          </a>
          <a
            href="/about"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            About
          </a>
          <a
            href="/skills"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            Skills
          </a>
          <a
            href="/project"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            Projects
          </a>
          <a
            href="/contact"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            Contact
          </a>
        </div>

        {/* Right Section - Social Links */}
        <div className="text-center md:text-right bg-gradient-to-r from-[#1a1a2e]/60 to-[#16213e]/60 rounded-2xl p-6 shadow-lg border border-indigo-500/30">
          <h3 className="text-xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 relative inline-block">
            Social Media
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></span>
          </h3>

          <div className="flex justify-center md:justify-end gap-6 mt-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/abdulhannann.noor/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-2xl text-gray-300 hover:text-blue-500 transition-transform duration-300 hover:scale-125"
            >
              <span className="absolute inset-0 rounded-full bg-blue-500/20 blur-md opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <FaFacebook className="relative" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/ahnoorwd"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-2xl text-gray-300 hover:text-white transition-transform duration-300 hover:scale-125"
            >
              <span className="absolute inset-0 rounded-full bg-gray-400/20 blur-md opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <FaGithub className="relative" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/abdul-hannan-noor-en/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-2xl text-gray-300 hover:text-blue-400 transition-transform duration-300 hover:scale-125"
            >
              <span className="absolute inset-0 rounded-full bg-blue-400/20 blur-md opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <FaLinkedin className="relative" />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} AH NOOR — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
