import React from "react";
import { Trophy, Code, FileText, GraduationCap, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const StatsSection = () => {
  const navigate = useNavigate();

  const stats = [
    {
      icon: GraduationCap,
      number: "3",
      title: "Academic Levels",
      desc: "SSC, HSC and pursuing B.Sc. in CSE",
      color: "from-cyan-400 to-blue-500",
      glow: "shadow-cyan-500/20",
      link: "/education",
    },
    {
      icon: FileText,
      number: "10+",
      title: "Lab Reports",
      desc: "University lab projects and reports",
      color: "from-emerald-400 to-teal-500",
      glow: "shadow-emerald-500/20",
      link: "/alllabreports",
    },
    {
      icon: Trophy,
      number: "5+",
      title: "Certificates",
      desc: "Online courses and skill certifications",
      color: "from-amber-400 to-orange-500",
      glow: "shadow-orange-500/20",
      link: "/certificates",
    },
    {
      icon: Code,
      number: "10+",
      title: "Projects",
      desc: "Practical coding and web projects",
      color: "from-fuchsia-400 to-purple-500",
      glow: "shadow-purple-500/20",
      link: "/project",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070A13] py-24 text-white">
      {/* Background Effects */}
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
            Portfolio Highlights
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            A quick overview of my academic progress, reports, certificates,
            and practical development experience.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => navigate(item.link)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20"
              >
                {/* Glow */}
                <div
                  className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${item.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-40`}
                />

                {/* Hover line */}
                <div
                  className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${item.color} transition-all duration-500 group-hover:w-full`}
                />

                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg ${item.glow}`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 group-hover:bg-white group-hover:text-slate-950">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="text-5xl font-black tracking-tight">
                    {item.number}
                  </h3>

                  <h4 className="mt-4 text-xl font-bold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {item.desc}
                  </p>

                  <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-slate-300">
                    <span className={`h-px w-8 bg-gradient-to-r ${item.color}`} />
                    View Details
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;