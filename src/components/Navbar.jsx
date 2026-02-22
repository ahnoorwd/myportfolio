import React from "react";
import { FaHome, FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { FcAbout } from "react-icons/fc";
import { GiSkills } from "react-icons/gi";
import { GrProjects } from "react-icons/gr";
import { IoIosContact } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import { MdOutlineCastForEducation } from "react-icons/md";
import { NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      {[
        { to: "/", icon: <FaHome />, label: "Home" },
        { to: "/about", icon: <FcAbout />, label: "About" },
        { to: "/skills", icon: <GiSkills />, label: "Skills" },
        { to: "/project", icon: <GrProjects />, label: "Projects" },
        {
          to: "/certificates",
          icon: <LiaCertificateSolid />,
          label: "Certificates",
        },
        {
          to: "/education",
          icon: <MdOutlineCastForEducation />,
          label: "Education",
        },
        { to: "/contact", icon: <IoIosContact />, label: "Contact" },
      ].map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-indigo-600 hover:text-white ${
                isActive
                  ? "bg-indigo-700 text-white font-semibold"
                  : "text-gray-300"
              }`
            }
          >
            {link.icon} {link.label}
          </NavLink>
        </li>
      ))}
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white shadow-lg px-4">
      {/* Left section */}
      <div className="navbar-start">
        {/* Mobile dropdown */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 w-52 rounded-box bg-[#16213e] text-white shadow-lg flex flex-col gap-2"
          >
            {links}
          </ul>
        </div>

        {/* Brand name */}
        <NavLink
          to="/"
          className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        >
          {/* Small devices */}
          <span className="md:hidden">NOOR</span>

          {/* Medium and up */}
          <span className="hidden md:inline">AH NOOR</span>
        </NavLink>
      </div>

      {/* Center links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-4">{links}</ul>
      </div>

      {/* Right side buttons */}
      <div className="navbar-end space-x-4">
        <a
          href="https://www.linkedin.com/in/abdul-hannan-noor-en/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-none hover:scale-105 hover:shadow-lg transition-transform duration-300 flex items-center gap-2"
        >
          <FaLinkedin /> LinkedIn
        </a>
        <a
          href="https://github.com/ahnoorwd"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-none hover:scale-105 hover:shadow-lg transition-transform duration-300 flex items-center gap-2"
        >
          <SiGithub /> GitHub
        </a>
      </div>
    </div>
  );
};

export default Navbar;
