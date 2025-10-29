import React from "react";
import { motion } from "framer-motion";
import { Code2, ArrowLeft, Coffee, Cpu, FileCode, Zap } from "lucide-react";
import { Link } from "react-router";

// Programming language cards
const languages = [
  {
    name: "C",
    icon: <Cpu className="w-10 h-10 text-blue-400" />,
    color: "from-blue-600 to-cyan-400",
    desc: "Strong grasp of fundamentals, data structures, and memory management.",
  },
  {
    name: "C++",
    icon: <Zap className="w-10 h-10 text-purple-400" />,
    color: "from-purple-600 to-pink-400",
    desc: "Experience with OOP concepts, STL, and problem-solving.",
  },
  {
    name: "Java",
    icon: <Coffee className="w-10 h-10 text-orange-400" />,
    color: "from-orange-500 to-yellow-400",
    desc: "Familiar with OOP design, exception handling, and backend logic.",
  },
  {
    name: "JavaScript",
    icon: <FileCode className="w-10 h-10 text-yellow-300" />,
    color: "from-yellow-400 to-amber-500",
    desc: "Proficient in ES6+, DOM manipulation, and asynchronous programming.",
  },
];

// Animation variants — “flip + fade” style
const cardVariants = {
  hidden: { opacity: 0, rotateY: 90 },
  visible: (i) => ({
    opacity: 1,
    rotateY: 0,
    transition: { duration: 0.7, delay: i * 0.15 },
  }),
};

const ProgrammingLanguages = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex justify-center mb-4">
            <Code2 className="w-12 h-12 text-yellow-400 animate-bounce" />
          </div>
          <h2 className="text-4xl font-bold">
            Programming <span className="text-primary">Languages</span>
          </h2>
          <p className="text-gray-400 mt-2">
            My foundation in programming across different languages.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {languages.map((lang, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className={`group relative bg-gradient-to-br ${lang.color} p-8 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:-rotate-1`}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-40 blur-2xl transition duration-500"></div>

              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                  {lang.icon}
                </div>
                <h3 className="text-2xl font-bold">{lang.name}</h3>
                <p className="text-sm text-white/90">{lang.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-12">
          <Link
            to="/skills"
            className="inline-flex w-40 justify-center items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgrammingLanguages;
