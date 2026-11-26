import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  animate,
} from "framer-motion";
import {
  FaGraduationCap,
  FaSchool,
  FaUniversity,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaTrophy,
  FaStar,
} from "react-icons/fa";

/* =========================================================
   EDIT YOUR EDUCATION HERE
   - result / outOf  → animated score counter (remove both to hide)
   - progress        → progress bar, only shown when status is "Running"
   - highlights      → small chips (optional)
   - accent          → keep Tailwind class strings written in full
   ========================================================= */

const educationData = [
  {
    id: 1,
    level: "Graduation",
    title: "BSc in Computer Science & Engineering",
    institute: "Metropolitan University",
    location: "Sylhet, Bangladesh",
    session: "2023 – 2026",
    year: "2023",
    status: "Running",
    resultLabel: "CGPA",
    result: 3.6,
    outOf: 4,
    progress: 92,
    highlights: ["Vice-Chancellor Scholarship 2024", "Final Semester"],
    icon: <FaUniversity />,
    accent: {
      gradient: "from-cyan-400 to-blue-500",
      text: "text-cyan-300",
      soft: "bg-cyan-400/10 border-cyan-400/30 text-cyan-200",
      glow: "rgba(34,211,238,0.45)",
    },
  },
  {
    id: 2,
    level: "Higher Secondary",
    title: "Higher Secondary Certificate (HSC)",
    institute: "Greenhill State College Sylhet ",
    location: "Sadar Sylhet, Bangladesh",
    session: "2018 – 2019",
    year: "2020",
    status: "Completed",
    resultLabel: "GPA",
    result: 3.83,
    outOf: 5,
    highlights: ["Science Group"],
    icon: <FaGraduationCap />,
    accent: {
      gradient: "from-violet-400 to-purple-600",
      text: "text-violet-300",
      soft: "bg-violet-400/10 border-violet-400/30 text-violet-200",
      glow: "rgba(167,139,250,0.45)",
    },
  },
  {
    id: 3,
    level: "Secondary",
    title: "Secondary School Certificate (SSC)",
    institute: "Rangpani Captain Rashid School & College",
    location: "Jaintapur, Sylhet",
    session: "2016 – 2017",
    year: "2018",
    status: "Completed",
    resultLabel: "GPA",
    result: 4.06,
    outOf: 5,
    highlights: ["Science Group"],
    icon: <FaSchool />,
    accent: {
      gradient: "from-fuchsia-400 to-pink-500",
      text: "text-fuchsia-300",
      soft: "bg-fuchsia-400/10 border-fuchsia-400/30 text-fuchsia-200",
      glow: "rgba(232,121,249,0.45)",
    },
  },
];

/* ---------- Number that counts up when visible ---------- */

const AnimatedNumber = ({ value, decimals = 2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display.toFixed(decimals)}</span>;
};

/* ---------- Card border: rotating gradient for "Running" ---------- */

const CardFrame = ({ running, children }) => (
  <div className="relative overflow-hidden rounded-[28px] p-[1.5px]">
    {running ? (
      <motion.div
        className="absolute inset-[-120%] bg-[conic-gradient(from_0deg,#22d3ee,#8b5cf6,#d946ef,#22d3ee)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    ) : (
      <div className="absolute inset-0 bg-white/10 transition-colors duration-500 group-hover:bg-white/25" />
    )}
    <div className="relative rounded-[27px] bg-[#0b1020]/95">{children}</div>
  </div>
);

/* ---------- One timeline item ---------- */

const TimelineItem = ({ edu, index }) => {
  const isLeft = index % 2 === 0;
  const running = edu.status === "Running";
  const hasResult = typeof edu.result === "number" && edu.outOf;

  // mouse-follow spotlight
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="relative grid md:grid-cols-2 md:gap-20">
      {/* Node on the line */}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        style={{ x: "-50%" }}
        className="absolute left-6 top-8 z-20 md:left-1/2"
      >
        {running && (
          <span className="absolute inset-0 animate-ping rounded-2xl bg-cyan-400/40" />
        )}
        <div
          className={`relative grid h-12 w-12 rotate-45 place-items-center rounded-2xl bg-gradient-to-br ${edu.accent.gradient} shadow-lg md:h-14 md:w-14`}
          style={{ boxShadow: `0 0 28px ${edu.accent.glow}` }}
        >
          <span className="-rotate-45 text-xl text-white md:text-2xl">
            {edu.icon}
          </span>
        </div>
      </motion.div>

      {/* Big outlined year on the empty side (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`pointer-events-none hidden items-start pt-4 md:row-start-1 md:flex ${
          isLeft
            ? "md:col-start-2 justify-start"
            : "md:col-start-1 justify-end"
        }`}
      >
        <div className={isLeft ? "text-left" : "text-right"}>
          <p
            className="select-none text-8xl font-black leading-none text-transparent lg:text-9xl"
            style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.12)" }}
          >
            {edu.year}
          </p>
          <p
            className={`mt-3 text-sm font-bold uppercase tracking-[0.35em] ${edu.accent.text}`}
          >
            {edu.level}
          </p>
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -70 : 70, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-16 md:row-start-1 md:pl-0 ${
          isLeft ? "md:col-start-1" : "md:col-start-2"
        }`}
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group"
          onMouseMove={handleMove}
        >
          <CardFrame running={running}>
            <div className="relative overflow-hidden rounded-[27px] p-6 md:p-8">
              {/* Spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px circle at var(--x) var(--y), rgba(255,255,255,0.07), transparent 45%)",
                }}
              />
              {/* Corner glow */}
              <div
                className={`absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${edu.accent.gradient} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
              />

              <div className="relative z-10">
                {/* Top row */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`rounded-full bg-gradient-to-r ${edu.accent.gradient} px-4 py-1 text-xs font-bold text-white md:hidden`}
                  >
                    {edu.level}
                  </span>
                  <span className="hidden text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 md:inline">
                    0{edu.id} / 0{educationData.length}
                  </span>

                  {running ? (
                    <span className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                      </span>
                      Running
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">
                      <FaCheckCircle className={edu.accent.text} />
                      Completed
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-black leading-snug text-white md:text-2xl">
                  {edu.title}
                </h3>

                <p className={`mt-2 font-bold ${edu.accent.text}`}>
                  {edu.institute}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt className="text-xs" />
                    {edu.session}
                  </span>
                  {edu.location && (
                    <span className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-xs" />
                      {edu.location}
                    </span>
                  )}
                </div>

                {/* Result + progress */}
                {(hasResult || running) && (
                  <div className="mt-6 flex flex-wrap items-end gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    {hasResult && (
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                          {edu.resultLabel}
                        </p>
                        <p className="mt-1 flex items-baseline gap-1">
                          <span
                            className={`bg-gradient-to-r ${edu.accent.gradient} bg-clip-text text-4xl font-black text-transparent`}
                          >
                            <AnimatedNumber value={edu.result} />
                          </span>
                          <span className="text-sm font-semibold text-slate-500">
                            / {edu.outOf.toFixed(2)}
                          </span>
                        </p>
                      </div>
                    )}

                    {running && edu.progress && (
                      <div className="min-w-[160px] flex-1">
                        <div className="mb-2 flex justify-between text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                          <span>Degree Progress</span>
                          <span className="text-cyan-300">{edu.progress}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${edu.progress}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.8,
                              ease: "easeOut",
                              delay: 0.4,
                            }}
                            className={`relative h-full rounded-full bg-gradient-to-r ${edu.accent.gradient}`}
                          >
                            {/* shine */}
                            <motion.span
                              className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                              animate={{ x: ["-40px", "220px"] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                repeatDelay: 1,
                              }}
                            />
                          </motion.div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Highlights */}
                {edu.highlights?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.highlights.map((h, i) => (
                      <motion.span
                        key={h}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${edu.accent.soft}`}
                      >
                        {h.toLowerCase().includes("scholarship") ? (
                          <FaTrophy />
                        ) : (
                          <FaStar className="text-[10px]" />
                        )}
                        {h}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardFrame>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ---------- Floating background orb ---------- */

const Orb = ({ className, duration = 12, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${className}`}
    animate={{ y: [0, -40, 0], x: [0, 25, 0], scale: [1, 1.1, 1] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

/* ---------- Section ---------- */

const Education = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
  });

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#070A13] px-4 py-24 text-white md:px-10">
      {/* Background */}
      <Orb className="-left-32 top-20 h-96 w-96 bg-cyan-500/15" duration={14} />
      <Orb
        className="-right-32 top-1/2 h-[28rem] w-[28rem] bg-violet-600/15"
        duration={16}
        delay={2}
      />
      <Orb
        className="bottom-0 left-1/3 h-80 w-80 bg-fuchsia-500/10"
        duration={18}
        delay={4}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300"
          >
            <FaGraduationCap />
            Academic Path
          </motion.span>

          <h2 className="mt-6 text-4xl font-black md:text-6xl">
            Education{" "}
            <motion.span
              className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent"
              style={{ backgroundSize: "200% auto" }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              Journey
            </motion.span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400 md:text-base">
            My academic background and ongoing studies — from school
            foundations to Computer Science &amp; Engineering.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* track */}
          <div className="absolute left-6 top-0 h-full w-[2px] -translate-x-1/2 rounded-full bg-white/10 md:left-1/2" />
          {/* line that draws while scrolling */}
          <motion.div
            style={{ scaleY: lineScale, x: "-50%" }}
            className="absolute left-6 top-0 h-full w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500 shadow-[0_0_14px_rgba(139,92,246,0.7)] md:left-1/2"
          />

          <div className="space-y-16 md:space-y-24">
            {educationData.map((edu, index) => (
              <TimelineItem key={edu.id} edu={edu} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;