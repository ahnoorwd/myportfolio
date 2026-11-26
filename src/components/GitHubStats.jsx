import React from "react";
import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaStar,
  FaCodeBranch,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

const githubUsername = "ahnoorwd";

const infoCards = [
  {
    icon: FaCodeBranch,
    title: "Open Source Mindset",
    desc: "I use GitHub to organize projects, track progress, maintain clean code and improve through regular practice.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: FaRocket,
    title: "Project Driven",
    desc: "Most of my learning comes from building real projects, experimenting with UI and improving my workflow.",
    color: "from-purple-400 to-fuchsia-500",
  },
];

const GitHubStats = () => {
  return (
    <section className="relative overflow-hidden bg-[#070A13] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Coding Activity
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            GitHub{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Contributions
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            My daily coding consistency, learning progress and project activity
            on GitHub.
          </p>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.7fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-10"
          >
            <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative z-10 mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black text-white">
                  Contribution Graph
                </h3>
                <p className="mt-3 text-sm text-slate-400 md:text-base">
                  Daily coding consistency on GitHub
                </p>
              </div>

              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-3xl text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:scale-110"
              >
                <FaGithub />
              </a>
            </div>

            <div className="relative z-10 overflow-x-auto rounded-3xl border border-white/10 bg-[#050816] p-5 md:p-7">
              <GitHubCalendar
                username={githubUsername}
                colorScheme="dark"
                blockSize={15}
                blockMargin={5}
                fontSize={15}
                theme={{
                  dark: [
                    "#161B22",
                    "#0EA5E9",
                    "#06B6D4",
                    "#3B82F6",
                    "#8B5CF6",
                  ],
                }}
              />
            </div>
          </motion.div>

          <div className="grid gap-6">
            {infoCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
                >
                  <div
                    className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${card.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
                  />
                  <div
                    className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${card.color} transition-all duration-500 group-hover:w-full`}
                  />

                  <div className="relative z-10">
                    <div
                      className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${card.color} text-2xl text-white shadow-lg`}
                    >
                      <Icon />
                    </div>

                    <h3 className="text-2xl font-black leading-tight">
                      {card.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative mx-auto mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/20 p-10 text-center shadow-2xl shadow-black/40 backdrop-blur-xl md:p-14"
        >
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-3xl text-cyan-300">
              <FaStar />
            </div>

            <h3 className="mt-7 text-3xl font-black md:text-4xl">
              Explore My GitHub Projects
            </h3>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Visit my GitHub profile to see source code, repositories and my
              continuous learning progress.
            </p>

            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-8 py-4 font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
            >
              <FaGithub />
              View GitHub Profile
              <FaArrowRight className="text-sm" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubStats;