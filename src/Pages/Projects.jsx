import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  FileText,
  Github,
  Layers,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import carrerhub from "../assets/carrerhub.jpg";
import gameshub from "../assets/gameshublogoo.jpg";
import heroio from "../assets/heroioo.jpeg";
import gadgethaven from "../assets/GadgetHeaven.webp";
import ds from "../assets/Datastructure.jpg";

const reactProjects = [
  {
    title: "Bangla Career Hub",
    image: carrerhub,
    live: "https://taupe-sunshine-5998de.netlify.app/",
    desc: "Career-focused React website with modern UI and responsive layout.",
    tech: ["React", "Tailwind", "Netlify"],
    color: "from-cyan-400 to-blue-500",
  },
  {
    title: "Games Hub",
    image: gameshub,
    live: "https://gamehubb12a9.web.app/",
    desc: "Interactive gaming platform built with clean frontend design.",
    tech: ["React", "Firebase", "CSS"],
    color: "from-purple-400 to-fuchsia-500",
  },
  {
    title: "Hero Io",
    image: heroio,
    live: "https://classy-cactus-2b1da3.netlify.app/",
    desc: "Creative landing page with smooth sections and attractive visuals.",
    tech: ["React", "UI Design", "Netlify"],
    color: "from-emerald-400 to-teal-500",
  },
  {
    title: "Gadget Haven",
    image: gadgethaven,
    live: "https://nurvai232b10a8.netlify.app/",
    desc: "Product-based gadget website with modern card layout.",
    tech: ["React", "Tailwind", "Responsive"],
    color: "from-orange-400 to-pink-500",
  },
];

const reports = [
  {
    title: "Memory Leak",
    image: ds,
    link: "https://docs.google.com/document/d/1aKr_lWWPQa02pFoFMI7rvRlHIYGrM1DnWdYc_M4olsc/edit?tab=t.0",
    color: "from-cyan-400 to-blue-500",
  },
  {
    title: "Operating System Lab",
    image: ds,
    link: "https://example.com/oslab.pdf",
    color: "from-purple-400 to-fuchsia-500",
  },
  {
    title: "Database Lab",
    image: ds,
    link: "https://example.com/databaselab.pdf",
    color: "from-emerald-400 to-teal-500",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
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
            Featured Work
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            React{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            A collection of my web projects, practical builds and academic work.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reactProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
            >
              <div
                className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${project.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
              />

              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#070A13] via-[#070A13]/40 to-transparent" />

                <span
                  className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${project.color} px-4 py-1 text-xs font-bold text-white shadow-lg`}
                >
                  React Project
                </span>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white hover:text-slate-950"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>

              <div className="relative z-10 p-6">
                <h3 className="text-xl font-black text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {project.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${project.color} px-5 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                  Visit Project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reports Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 mt-28 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
            Academic Work
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Research &{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Reports
            </span>
          </h2>
        </motion.div>

        {/* Reports */}
        <div className="grid gap-8 md:grid-cols-3">
          {reports.map((report, index) => (
            <motion.a
              key={report.title}
              href={report.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
            >
              <img
                src={report.image}
                alt={report.title}
                className="h-60 w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070A13] via-[#070A13]/70 to-transparent" />

              <div
                className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${report.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
              />

              <div className="absolute inset-0 flex flex-col justify-end p-7">
                <div
                  className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${report.color} text-white shadow-lg`}
                >
                  <FileText className="h-7 w-7" />
                </div>

                <h4 className="text-2xl font-black text-white">
                  {report.title}
                </h4>

                <p className="mt-3 text-sm text-slate-300">
                  Click to view academic report
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-4xl rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl"
        >
          <Sparkles className="mx-auto h-8 w-8 text-cyan-300" />

          <h3 className="mt-5 text-2xl font-black md:text-3xl">
            More projects are coming soon.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            I am continuously building new projects to improve my frontend,
            backend and problem-solving skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;