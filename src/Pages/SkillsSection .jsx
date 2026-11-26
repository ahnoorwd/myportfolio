import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Monitor, Zap, ArrowUpRight } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Monitor,
    color: "from-cyan-400 to-blue-500",
    desc: "React, HTML, CSS, Tailwind CSS, JavaScript",
    link: "/frontend",
  },
  {
    title: "Backend & Database",
    icon: Database,
    color: "from-emerald-400 to-teal-500",
    desc: "Firebase, MongoDB, DBMS and API integration",
    link: "/backend",
  },
  {
    title: "Programming Languages",
    icon: Code,
    color: "from-purple-400 to-fuchsia-500",
    desc: "C, C++, Java, Python and problem solving",
    link: "/programing",
  },
  {
    title: "Core Skills",
    icon: Zap,
    color: "from-amber-400 to-orange-500",
    desc: "Algorithms, debugging, logic building and clean code",
    link: "/coreskills",
  },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#070A13] py-24 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            My Abilities
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Skill{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Categories
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            Explore my development skills, programming foundation and technical
            abilities through organized categories.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.a
                key={category.title}
                href={category.link}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative min-h-[310px] overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
              >
                {/* Glow */}
                <div
                  className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${category.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
                />

                <div
                  className={`absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-gradient-to-br ${category.color} opacity-10 blur-3xl transition-all duration-500 group-hover:opacity-30`}
                />

                {/* Top line */}
                <div
                  className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${category.color} transition-all duration-500 group-hover:w-full`}
                />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${category.color} text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>

                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 group-hover:bg-white group-hover:text-slate-950">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="text-2xl font-black leading-tight text-white">
                    {category.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">
                    {category.desc}
                  </p>

                  <div className="mt-7 flex items-center gap-3 text-sm font-bold text-slate-300">
                    <span
                      className={`h-px w-8 bg-gradient-to-r ${category.color}`}
                    />
                    View Details
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-14 max-w-4xl rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl"
        >
          <h3 className="text-2xl font-black md:text-3xl">
            I combine design sense with development skills.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            My focus is not only writing code, but also creating clean,
            responsive, modern and user-friendly digital experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;