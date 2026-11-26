import React from "react";
import { NavLink } from "react-router";
import {
  FaHome,
  FaGithub,
  FaLinkedinIn,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { GiSkills } from "react-icons/gi";
import { GrProjects } from "react-icons/gr";
import { IoIosContact } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import { MdOutlineCastForEducation } from "react-icons/md";

const navItems = [
  { to: "/", icon: FaHome, label: "Home" },
  { to: "/about", icon: FcAbout, label: "About" },
  { to: "/skills", icon: GiSkills, label: "Skills" },
  { to: "/project", icon: GrProjects, label: "Projects" },
  { to: "/certificates", icon: LiaCertificateSolid, label: "Certificates" },
  { to: "/education", icon: MdOutlineCastForEducation, label: "Education" },
  { to: "/contact", icon: IoIosContact, label: "Contact" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070A13]/80 px-4 py-3 text-white shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Brand */}
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-lg font-black shadow-lg shadow-cyan-500/25 transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
            AH
          </div>

          <div>
            <h1 className="text-xl font-black tracking-wide">
              AH{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                NOOR
              </span>
            </h1>
            <p className="hidden text-xs tracking-[0.25em] text-slate-400 md:block">
              WEB DEVELOPER
            </p>
          </div>
        </NavLink>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xl lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
                        : "text-slate-300 hover:bg-white/10 hover:text-cyan-300"
                    }`
                  }
                >
                  <Icon className="text-base transition-transform duration-300 group-hover:scale-110" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://www.linkedin.com/in/abdul-hannan-noor-en/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-lg text-slate-300 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:text-sky-300 hover:shadow-sky-500/20"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/ahnoorwd"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-lg text-slate-300 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:text-white hover:shadow-purple-500/20"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <NavLink
            to="/contact"
            className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
          >
            Hire Me
          </NavLink>
        </div>

        {/* Mobile Dropdown */}
        <div className="dropdown dropdown-end lg:hidden">
          <label
            tabIndex={0}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-xl text-cyan-300 shadow-lg"
          >
            <FaBars />
          </label>

          <ul
            tabIndex={0}
            className="menu dropdown-content mt-4 w-72 rounded-3xl border border-white/10 bg-[#070A13]/95 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl"
          >
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `mb-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white"
                          : "text-slate-300 hover:bg-white/10 hover:text-cyan-300"
                      }`
                    }
                  >
                    <Icon className="text-lg" />
                    {item.label}
                  </NavLink>
                </li>
              );
            })}

            <div className="mt-3 border-t border-white/10 pt-4">
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/abdul-hannan-noor-en/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-slate-300 hover:text-sky-300"
                >
                  <FaLinkedinIn />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/ahnoorwd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-slate-300 hover:text-white"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>

              <NavLink
                to="/contact"
                className="mt-3 flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25"
              >
                Hire Me
              </NavLink>
            </div>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;