import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/project" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/abdulhannann.noor/",
    icon: FaFacebookF,
    glow: "group-hover:shadow-blue-500/40 group-hover:text-blue-400",
  },
  {
    name: "GitHub",
    href: "https://github.com/ahnoorwd",
    icon: FaGithub,
    glow: "group-hover:shadow-white/30 group-hover:text-white",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/abdul-hannan-noor-en/",
    icon: FaLinkedinIn,
    glow: "group-hover:shadow-sky-500/40 group-hover:text-sky-400",
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#070A13] text-white">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_32%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_30%),linear-gradient(135deg,#070A13_0%,#10172A_45%,#06162E_100%)]" />
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
      <div className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-16">
        {/* Top CTA */}
        <div className="mb-12 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-blue-950/30 backdrop-blur-xl md:flex md:items-center md:justify-between md:p-8">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Available for projects
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Let’s build something elegant together.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              I create modern, responsive and user-focused web experiences using
              React, Tailwind CSS and clean front-end architecture.
            </p>
          </div>

          <a
            href="/hire-me"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 md:mt-0"
          >
            Hire Me
          </a>
        </div>

        {/* Main footer */}
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-black tracking-wide">
              AH{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                NOOR
              </span>
            </h3>

            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Front-End Developer focused on crafting premium digital
              interfaces, smooth user experiences and scalable React
              applications.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <a
                href="mailto:yourmail@example.com"
                className="flex items-center gap-3 transition-colors duration-300 hover:text-cyan-300"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-cyan-300">
                  <FaEnvelope />
                </span>
                yourmail@example.com
              </a>

              <p className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-purple-300">
                  <FaMapMarkerAlt />
                </span>
                Bangladesh · Remote Friendly
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-5 text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-3 text-sm text-slate-300 transition-all duration-300 hover:translate-x-1 hover:text-cyan-300"
                  >
                    <span className="h-px w-5 bg-slate-600 transition-all duration-300 group-hover:w-8 group-hover:bg-cyan-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 backdrop-blur-xl">
            <h4 className="text-lg font-bold text-white">Connect With Me</h4>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Follow my work, projects and coding journey through my social
              platforms.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map(({ name, href, icon: Icon, glow }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="group"
                >
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-xl text-slate-300 shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/20 ${glow}`}
                  >
                    <Icon />
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">
                Status
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Open to Front-End Developer opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center text-sm text-slate-400 md:flex-row md:text-left">
          <p>© {year} AH NOOR. All Rights Reserved.</p>

          <div className="flex items-center gap-5">
            <a
              href="/privacy"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Privacy
            </a>
            <span className="h-4 w-px bg-white/20" />
            <a
              href="/contact"
              className="transition-colors duration-300 hover:text-cyan-300"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-cyan-300 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
              aria-label="Scroll to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
