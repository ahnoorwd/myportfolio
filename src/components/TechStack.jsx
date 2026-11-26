import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
   SiCss,
  SiFirebase,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";

const technologies = [
  {
    name: "React",
    icon: SiReact,
    level: "Advanced",
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    level: "Advanced",
    color: "from-yellow-300 to-orange-400",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    level: "Advanced",
    color: "from-sky-400 to-cyan-500",
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    level: "Expert",
    color: "from-orange-400 to-red-500",
  },
  
  {
  name: "CSS3",
  icon: SiCss,
  level: "Expert",
  color: "from-blue-400 to-indigo-500",
},
  {
    name: "Firebase",
    icon: SiFirebase,
    level: "Intermediate",
    color: "from-yellow-400 to-orange-500",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    level: "Intermediate",
    color: "from-green-400 to-emerald-600",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    level: "Intermediate",
    color: "from-green-400 to-lime-500",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    level: "Intermediate",
    color: "from-slate-300 to-slate-500",
  },
  {
    name: "Git",
    icon: SiGit,
    level: "Advanced",
    color: "from-orange-400 to-red-500",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    level: "Advanced",
    color: "from-white to-slate-400",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    level: "Deployment",
    color: "from-white to-slate-400",
  },
];

const TechStack = () => {
  return (
    <section className="relative overflow-hidden bg-[#070A13] py-24 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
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
            My Technical Arsenal
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Tech{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            The tools and technologies I use to build modern, responsive,
            scalable and user-friendly web applications.
          </p>
        </motion.div>

        {/* Tech Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
              >
                {/* Glow */}
                <div
                  className={`absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${tech.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
                />

                {/* Top line */}
                <div
                  className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${tech.color} transition-all duration-500 group-hover:w-full`}
                />

                <div className="relative z-10">
                  <div
                    className={`mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${tech.color} shadow-lg`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {tech.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {tech.level}
                  </p>

                  <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full w-[85%] rounded-full bg-gradient-to-r ${tech.color}`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl"
        >
          <h3 className="text-2xl font-bold md:text-3xl">
            I don’t just use tools — I build experiences with them.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            From clean UI development to deployment, I focus on creating smooth,
            fast and modern web applications with practical technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;