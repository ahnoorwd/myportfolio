import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  BookOpenCheck,
  Rocket,
  BriefcaseBusiness,
} from "lucide-react";

const timeline = [
  {
    year: "2022",
    title: "Started Web Development",
    desc: "Began learning HTML, CSS, JavaScript and basic website structure.",
    icon: BookOpenCheck,
    color: "from-cyan-400 to-blue-500",
  },
  {
    year: "2023",
    title: "React Learning Journey",
    desc: "Started building interactive UI components and single page applications with React.",
    icon: Code2,
    color: "from-blue-400 to-indigo-500",
  },
  {
    year: "2024",
    title: "University Projects & Lab Reports",
    desc: "Completed academic projects, assignments and practical lab reports for CSE.",
    icon: GraduationCap,
    color: "from-purple-400 to-fuchsia-500",
  },
  {
    year: "2025",
    title: "Portfolio & Real Projects",
    desc: "Focused on modern portfolio design, responsive layouts, Firebase, MongoDB and full-stack basics.",
    icon: Rocket,
    color: "from-emerald-400 to-teal-500",
  },
  {
    year: "2026",
    title: "Open For Opportunities",
    desc: "Ready for internships, freelance work and front-end developer opportunities.",
    icon: BriefcaseBusiness,
    color: "from-amber-400 to-orange-500",
  },
];

const ExperienceTimeline = () => {
  return (
    <section className="relative overflow-hidden bg-[#070A13] py-24 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            My Journey
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Experience{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            A quick view of my learning path, academic progress, practical work
            and future career direction.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-5 z-20 -translate-x-1/2 md:left-1/2">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg shadow-cyan-500/20`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-16 w-full md:ml-0 md:w-[44%] ${
                      isLeft ? "md:pr-10" : "md:pl-10"
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20">
                      <div
                        className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${item.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
                      />

                      <div
                        className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${item.color} transition-all duration-500 group-hover:w-full`}
                      />

                      <div className="relative z-10">
                        <span
                          className={`inline-flex rounded-full bg-gradient-to-r ${item.color} px-4 py-1 text-sm font-bold text-white`}
                        >
                          {item.year}
                        </span>

                        <h3 className="mt-5 text-2xl font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-300">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;