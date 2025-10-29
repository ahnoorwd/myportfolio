import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Server } from "lucide-react";
import { Link } from "react-router";

const backendSkills = [
  { name: "Node.js", level: 75, color: "bg-green-500" },
  { name: "Express.js", level: 70, color: "bg-lime-500" },
  { name: "MongoDB", level: 85, color: "bg-emerald-500" },
  { name: "Firebase", level: 80, color: "bg-yellow-400" },
  { name: "SQL / DBMS", level: 90, color: "bg-blue-500" },
  { name: "RESTful APIs", level: 78, color: "bg-teal-500" },
];

// Animation variants for a nice staggered "pop" entry
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
};

const BackendSkills = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white" id="backend-skills">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header with animated icon */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <Server className="w-12 h-12 text-green-400 animate-pulse" />
          </div>
          <h2 className="text-4xl font-bold">
            Backend & <span className="text-green-400">Database</span>
          </h2>
          <p className="text-gray-400 mt-2">
            My experience with backend development and data management.
          </p>
        </motion.div>

        {/* Skill bars with animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {backendSkills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="flex justify-between mb-1">
                <span className="font-semibold">{skill.name}</span>
                <span className="text-gray-400 font-semibold">{skill.level}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`${skill.color} h-4 rounded-full shadow-md`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Back Button */}
        <Link
          to="/skills"
          className="inline-flex w-40 justify-center mt-10 items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
      </div>
    </section>
  );
};

export default BackendSkills;
