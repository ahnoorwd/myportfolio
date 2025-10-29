import React from "react";
import { FaHome } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { GiSkills } from "react-icons/gi";
import { GrProjects } from "react-icons/gr";
import { IoIosContact } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import { MdOutlineCastForEducation } from "react-icons/md";
import { NavLink } from "react-router"; // fixed import

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <FaHome /> Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <FcAbout /> About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/skills"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <GiSkills /> Skills
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/project"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <GrProjects /> Projects
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/certificates"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <LiaCertificateSolid /> Certificates
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/education"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <MdOutlineCastForEducation /> Education
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `flex items-center gap-2 transition-all duration-300 hover:text-indigo-400 ${
              isActive ? "text-indigo-400 font-semibold underline underline-offset-4" : ""
            }`
          }
        >
          <IoIosContact /> Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white shadow-lg px-4">
      {/* Left section */}
      <div className="navbar-start">
        {/* Mobile dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 w-52 rounded-box bg-[#16213e] text-white shadow-lg"
          >
            {links}
          </ul>
        </div>

        {/* Brand name */}
        <a className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AH NOOR
        </a>
      </div>

      {/* Center links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-4">{links}</ul>
      </div>

      {/* Right side button */}
      <div className="navbar-end space-x-4">
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-none hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          LinkedIn
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-none hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          GitHub
        </a>
      </div>
    </div>
  );
};

export default Navbar;
