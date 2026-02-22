import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/noorprofilefacebook.jpg"; // <-- replace with your image path
import StatsSection from "./StatsSection";
import profileWinter from "../assets/noorwinter.jpeg"
// import { div } from "framer-motion/client";
import LatestNews from "./LatestNews";

const Home = () => {
  return (
    <div>
         <div className="min-h-screen py-6 flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-16 bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white ">
      {/* Left Section */}
      <div className="w-full md:w-1/2 flex flex-col justify-center mt-10 md:mt-0 space-y-5 px-8">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"
        >
          Hi, I'm AH NOOR 👋
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-2xl md:text-3xl font-semibold text-indigo-300"
        >
          Front-End Developer | React Enthusiast
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-gray-300 leading-relaxed text-base md:text-lg max-w-xl"
        >
          I’m a passionate web developer focused on crafting clean, user-friendly
          experiences with modern technologies like React, Tailwind CSS, and
          JavaScript. I love turning ideas into visually stunning web solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap gap-4 mt-4"
        >
          <a
            href="/CURRICULLAM  VITAE.pdf" // replace with your CV file path
            download
            className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Download CV
          </a>

          <a
            href="/contact"
            className="px-6 py-3 rounded-full border border-indigo-400 text-indigo-300 hover:bg-indigo-500 hover:text-white font-semibold transition-all duration-300"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Right Section (Image) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex justify-center"
      >
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-70"></div>
          <img
             src={profileWinter}
            alt="AH NOOR"
            className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-indigo-400 shadow-xl"
          />
        </div>
      </motion.div>

      

         </div>


         <LatestNews></LatestNews>
         <StatsSection></StatsSection>
         
    </div>
    
  );
};

export default Home;

