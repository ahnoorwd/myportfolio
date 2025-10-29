import React from "react";
import { motion } from "framer-motion";
import { Brain, Bug, Workflow, Target, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

const coreSkills = [
  {
    title: "Problem Solving",
    icon: <Brain className="w-10 h-10 text-cyan-400" />,
    desc: "I approach problems logically and efficiently, aiming to write optimal, clean solutions.",
  },
  {
    title: "Algorithms",
    icon: <Workflow className="w-10 h-10 text-violet-400" />,
    desc: "Comfortable with sorting, searching, and basic algorithmic complexity understanding.",
  },
  {
    title: "Debugging",
    icon: <Bug className="w-10 h-10 text-rose-400" />,
    desc: "Able to identify and fix issues quickly using structured debugging techniques.",
  },
  {
    title: "Focus & Consistency",
    icon: <Target className="w-10 h-10 text-amber-400" />,
    desc: "Persistent learner with strong attention to detail and steady growth mindset.",
  },
];

// Floating animation for cards
const floatAnimation = {
  initial: { y: 40, opacity: 0, scale: 0.95 },
  animate: (i) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring",
      stiffness: 100,
    },
  }),
};

const CoreSkills = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Glow background orbs */}
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-cyan-500/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/20 blur-[150px] rounded-full"></div>

      <div className="container mx-auto px-6 max-w-6xl text-center relative z-10">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          Core <span className="text-primary">Skills</span>
        </motion.h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {coreSkills.map((skill, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={floatAnimation}
              initial="initial"
              animate="animate"
              className="relative bg-white/5 backdrop-blur-md border border-white/10 hover:border-primary/60 rounded-3xl p-8 shadow-lg text-center group transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/30"
            >
              {/* Neon border effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

              <div className="relative z-10 flex flex-col items-center space-y-4">
                <div className="p-4 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold">{skill.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-14">
          <Link
            to="/skills"
            className="inline-flex w-40 justify-center items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoreSkills;
