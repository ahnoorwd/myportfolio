import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Monitor, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Monitor className="w-10 h-10 text-white" />,
    color: "from-blue-500 to-indigo-500",
    desc: "React, HTML, CSS, Tailwind, JavaScript",
    link: "/frontend", // set your target section ID
  },
  {
    title: "Backend & Database",
    icon: <Database className="w-10 h-10 text-white" />,
    color: "from-green-500 to-emerald-500",
    desc: "Firebase, MongoDB, DBMS",
    link: "/backend",
  },
  {
    title: "Programming Languages",
    icon: <Code className="w-10 h-10 text-white" />,
    color: "from-purple-500 to-pink-500",
    desc: "C, C++, Java, Python",
    link: "/programing",
  },
  {
    title: "Core Skills",
    icon: <Zap className="w-10 h-10 text-white" />,
    color: "from-yellow-400 to-orange-500",
    desc: "Problem Solving, Algorithms, Debugging",
    link: "/coreskills",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-base-200">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          My <span className="text-primary">Skills</span>
        </motion.h2>

        <p className="text-gray-400 mb-12 text-base sm:text-lg px-2">
          Click on any category to see detailed skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.a
              key={index}
              href={category.link}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative group p-8 rounded-3xl bg-gradient-to-br ${category.color} shadow-2xl cursor-pointer text-white transition-transform duration-300 overflow-hidden block`}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-50 blur-xl transition duration-500"></div>

              <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-4">
                <div className="p-4 bg-white/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold drop-shadow-md">
                  {category.title}
                </h3>
                <p className="text-sm sm:text-base text-white/90 text-center">
                  {category.desc}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
