import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

const frontendSkills = [
  {
    name: "React.js",
    level: 80,
    color: "from-cyan-400 via-blue-500 to-purple-500",
  },
  {
    name: "HTML",
    level: 95,
    color: "from-orange-400 via-red-500 to-pink-500",
  },
  {
    name: "CSS",
    level: 95,
    color: "from-blue-400 via-cyan-500 to-teal-400",
  },
  {
    name: "JavaScript",
    level: 85,
    color: "from-yellow-300 via-orange-400 to-red-400",
  },
  {
    name: "Tailwind CSS",
    level: 90,
    color: "from-sky-400 via-cyan-400 to-blue-500",
  },
  {
    name: "DaisyUI",
    level: 95,
    color: "from-pink-400 via-fuchsia-500 to-purple-500",
  },
];

const FrontendSkills = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#070A13] py-24 text-white"
      id="frontend-skills"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />

      <div className="relative mx-auto max-w-4xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-4xl font-black md:text-5xl"
        >
          Frontend{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-slate-400"
        >
          My frontend technologies and current skill progress.
        </motion.p>

        <div className="space-y-7 rounded-[32px] border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-10">
          {frontendSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="mb-2 flex justify-between">
                <span className="font-bold text-slate-100 transition-colors duration-300 group-hover:text-cyan-300">
                  {skill.name}
                </span>

                <span className="font-bold text-slate-400">
                  {skill.level}%
                </span>
              </div>

              <div className="h-4 w-full overflow-hidden rounded-full bg-white/10 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color} shadow-lg`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          to="/skills"
          className="mt-8 inline-flex w-40 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-5 py-3 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </Link>
      </div>
    </section>
  );
};

export default FrontendSkills;