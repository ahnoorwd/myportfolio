import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  animate,
  useInView,
} from "framer-motion";
import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaBrain,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

import profileWinter from "../assets/noorwinter.jpeg";
import StatsSection from "./StatsSection";
import TechStack from "../components/TechStack";
import ExperienceTimeline from "../components/ExperienceTimeline";
import GitHubStats from "../components/GitHubStats";

/* =========================================================
   EDIT YOUR HERO TEXT HERE
   ========================================================= */

const NAME = "AH NOOR";

const ROLES = [
  "MERN Stack Developer",
  "React Developer",
  "Machine Learning Enthusiast",
];

const AVAILABILITY = "Available for Projects & Opportunities";

const INTRO =
  "I build premium, responsive and user-focused web apps with the MERN stack — React, Node.js, Express and MongoDB — and I'm exploring machine learning through my final-year research.";

// Tip: rename the file in /public to something without spaces, e.g. /AH-NOOR-CV.pdf
const CV_FILE = "Abdun_Nur_CV (4).pdf";
const CV_DOWNLOAD_NAME = "AH-NOOR-CV.pdf"; // name the visitor's file is saved as

const GITHUB_URL = "https://github.com/ahnoorwd";

const TECH = [
  { icon: FaReact, label: "React", color: "text-cyan-300" },
  { icon: FaNodeJs, label: "Node.js", color: "text-emerald-400" },
  { icon: SiMongodb, label: "MongoDB", color: "text-emerald-400" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "text-cyan-300" },
  { icon: SiJavascript, label: "JavaScript", color: "text-yellow-300" },
];

// Icons that slowly orbit around your photo (add/remove freely)
const ORBIT_ICONS = [
  { icon: FaNodeJs, color: "#4ade80", label: "Node.js" },
  { icon: SiMongodb, color: "#22c55e", label: "MongoDB" },
  { icon: SiJavascript, color: "#facc15", label: "JavaScript" },
  { icon: SiTailwindcss, color: "#38bdf8", label: "Tailwind CSS" },
  { icon: SiExpress, color: "#e2e8f0", label: "Express" },
  { icon: FaPython, color: "#60a5fa", label: "Python" },
  { icon: FaGitAlt, color: "#f97316", label: "Git" },
];

/* ---------- Icons orbiting around the photo ---------- */

const OrbitIcons = ({ icons, reduce, duration = 40 }) => (
  <motion.div
    className="pointer-events-none absolute -inset-10 z-10 md:-inset-16"
    animate={reduce ? undefined : { rotate: 360 }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  >
    {/* faint orbit path */}
    <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />

    {icons.map(({ icon: Icon, color, label }, i) => {
      const angle = (i / icons.length) * 2 * Math.PI - Math.PI / 2;
      const left = 50 + 50 * Math.cos(angle);
      const top = 50 + 50 * Math.sin(angle);

      return (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${left}%`, top: `${top}%` }}
        >
          {/* counter-rotate so the icon always stays upright */}
          <motion.div
            animate={reduce ? undefined : { rotate: -360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 1.2 + i * 0.12,
                type: "spring",
                stiffness: 200,
                damping: 12,
              }}
              title={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#0b1020]/90 shadow-lg backdrop-blur-md md:h-12 md:w-12"
              style={{ boxShadow: `0 0 18px ${color}55` }}
            >
              <Icon className="text-base md:text-xl" style={{ color }} />
            </motion.div>
          </motion.div>
        </div>
      );
    })}
  </motion.div>
);

/* ---------- Typewriter hook ---------- */

const useTypewriter = (words, disabled) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled) return;
    const current = words[index % words.length];
    let timer;

    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 300);
    } else {
      timer = setTimeout(
        () =>
          setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 40 : 85
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, disabled]);

  return disabled ? words[0] : text;
};

/* ---------- Count-up number ---------- */

const CountUp = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      delay: 0.8,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

/* ---------- Magnetic wrapper for buttons ---------- */

const Magnetic = ({ children, strength = 0.3 }) => {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

/* ---------- Name with letter-by-letter reveal ---------- */

const AnimatedName = ({ text }) => {
  const letters = text.split("");
  const n = letters.length;

  return (
    <span className="inline-block" style={{ perspective: 600 }}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: 0.35 + i * 0.07,
            type: "spring",
            stiffness: 180,
            damping: 14,
          }}
          className="inline-block"
          style={{
            // one continuous gradient spread across all letters
            backgroundImage:
              "linear-gradient(90deg,#67e8f9,#60a5fa,#a78bfa,#c084fc)",
            backgroundSize: `${n * 100}% 100%`,
            backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 0`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
};

/* ---------- Page ---------- */

const Home = () => {
  const reduce = useReducedMotion();
  const role = useTypewriter(ROLES, reduce);

  // Mouse parallax (desktop only — touch devices never fire mousemove here)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const photoX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const photoY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const cardX = useTransform(sx, [-0.5, 0.5], [32, -32]);
  const cardY = useTransform(sy, [-0.5, 0.5], [32, -32]);
  const orbX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const orbY = useTransform(sy, [-0.5, 0.5], [-40, 40]);

  const handleHeroMove = (e) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // slow floating: up/down + optional sideways drift + slight tilt
  const float = (distance, duration, drift = 0, tilt = 0) =>
    reduce
      ? {}
      : {
          animate: {
            y: [0, distance, 0, distance / 2, 0],
            x: [0, drift, 0, -drift, 0],
            rotate: [0, tilt, 0, -tilt, 0],
          },
          transition: { duration, repeat: Infinity, ease: "easeInOut" },
        };

  return (
    <div className="bg-[#070A13] text-white">
      {/* HERO SECTION */}
      <section
        onMouseMove={handleHeroMove}
        className="relative min-h-screen overflow-hidden px-6 py-20 md:px-16"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.2),transparent_35%),linear-gradient(135deg,#070A13_0%,#10172A_50%,#06162E_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

        {/* Floating orbs (follow the mouse a little) — hidden on mobile for performance */}
        <motion.div
          style={{ x: orbX, y: orbY }}
          className="pointer-events-none absolute left-10 top-28 hidden h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl md:block"
        />
        <motion.div
          style={{ x: cardX, y: cardY }}
          className="pointer-events-none absolute bottom-20 right-10 hidden h-52 w-52 rounded-full bg-purple-500/15 blur-3xl md:block"
        />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-14">
          {/* Left Content */}
          <div className="text-center md:text-left">
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm font-semibold text-cyan-300"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              {AVAILABILITY}
            </motion.div>

            {/* Name */}
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                Hi, I'm&nbsp;
              </motion.span>
              <AnimatedName text={NAME} />
            </h1>

            {/* Typing role */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="mt-5 min-h-[2.5rem] text-2xl font-bold text-slate-200 md:min-h-[3rem] md:text-4xl"
            >
              {role}
              <span className="ml-1 inline-block w-[3px] animate-pulse bg-cyan-300 align-middle text-transparent">
                |
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.8 }}
              className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0 md:text-lg"
            >
              {INTRO}
            </motion.p>

            {/* Tech pills (staggered) */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.08, delayChildren: 1.2 },
                },
              }}
              className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start"
            >
              {TECH.map(({ icon: Icon, label, color }) => (
                <motion.span
                  key={label}
                  variants={{
                    hidden: { opacity: 0, y: 15, scale: 0.9 },
                    show: { opacity: 1, y: 0, scale: 1 },
                  }}
                  whileHover={{ y: -3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-300/30 hover:bg-white/10"
                >
                  <Icon className={color} /> {label}
                </motion.span>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start"
            >
              <Magnetic>
                <a
                  href={CV_FILE}
                  download={CV_DOWNLOAD_NAME}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/25 transition-shadow duration-300 hover:shadow-cyan-500/40"
                >
                  {/* shine sweep */}
                  {!reduce && (
                    <motion.span
                      className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      initial={{ x: "-120%" }}
                      animate={{ x: "420%" }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatDelay: 2.5,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  <FaDownload className="relative transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span className="relative">Download CV</span>
                </a>
              </Magnetic>

              <Magnetic>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold text-slate-200 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/40 hover:text-cyan-300"
                >
                  <FaEnvelope />
                  Contact Me
                </Link>
              </Magnetic>

              <Magnetic>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold text-slate-200 backdrop-blur-xl transition-colors duration-300 hover:border-purple-300/40 hover:text-purple-300"
                >
                  <FaGithub />
                  GitHub
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Image — shown first on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-first flex justify-center md:order-last"
          >
            <motion.div style={{ x: photoX, y: photoY }} className="relative">
              {/* Rotating ring — blur only on desktop */}
              <motion.div
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full bg-[conic-gradient(from_90deg,#22d3ee,#3b82f6,#a855f7,#22d3ee)] opacity-70 md:-inset-6 md:blur-sm"
              />

              {/* Glow */}
              <div className="absolute -inset-10 rounded-full bg-cyan-500/20 blur-3xl" />

              {/* Orbiting tech icons */}
              <OrbitIcons icons={ORBIT_ICONS} reduce={reduce} />

              {/* Photo */}
              <motion.div
                {...float(-14, 8)}
                className="relative rounded-full border border-white/10 bg-[#0b1020] p-2 shadow-2xl shadow-black/40 md:p-3"
              >
                <img
                  src={profileWinter}
                  alt={NAME}
                  className="h-56 w-56 rounded-full border-4 border-cyan-300/40 object-cover shadow-2xl sm:h-72 sm:w-72 md:h-[380px] md:w-[380px]"
                />
              </motion.div>

              {/* Mini card: React Developer */}
              <motion.div
                style={{ x: cardX, y: cardY }}
                className="absolute -left-4 top-6 z-20 md:-left-8 md:top-10"
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <motion.div
                    {...float(-18, 9, 10, 3)}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 shadow-xl backdrop-blur-xl md:px-4 md:py-3"
                  >
                    <FaReact className="text-xl text-cyan-300 md:text-2xl" />
                    <div>
                      <p className="text-xs font-bold text-cyan-300 md:text-sm">
                        React
                      </p>
                      <p className="text-[10px] text-slate-300 md:text-xs">
                        Developer
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Mini card: Projects counter */}
              <motion.div
                style={{ x: cardX, y: cardY }}
                className="absolute -right-4 bottom-8 z-20 md:-right-8 md:bottom-12"
              >
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                >
                  <motion.div
                    {...float(18, 10, -10, -3)}
                    className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-center shadow-xl backdrop-blur-xl md:px-4 md:py-3"
                  >
                    <p className="text-base font-black text-purple-300 md:text-xl">
                      <CountUp to={10} suffix="+" />
                    </p>
                    <p className="text-[10px] text-slate-300 md:text-xs">
                      Projects
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Mini card: ML Research (new) — hidden on very small screens */}
              <motion.div
                style={{ x: cardX, y: cardY }}
                className="absolute -right-6 top-4 z-20 hidden sm:block md:-right-12 md:top-8"
              >
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 }}
                >
                  <motion.div
                    {...float(-14, 11, 8, 2)}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 shadow-xl backdrop-blur-xl md:px-4 md:py-3"
                  >
                    <FaBrain className="text-xl text-fuchsia-300 md:text-2xl" />
                    <div>
                      <p className="text-xs font-bold text-fuchsia-300 md:text-sm">
                        ML
                      </p>
                      <p className="text-[10px] text-slate-300 md:text-xs">
                        Research
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator — mouse icon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-slate-500/60 pt-2">
            <motion.span
              animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-cyan-300"
            />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
            Scroll
          </span>
        </motion.div>
      </section>

      <TechStack />
      <StatsSection />
      <ExperienceTimeline />
      <GitHubStats />
    </div>
  );
};

export default Home;