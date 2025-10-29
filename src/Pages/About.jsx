import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, User, GraduationCap } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-gradient-to-b from-base-200 via-base-100 to-base-200 text-center overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold mb-4"
        >
          About <span className="text-primary">Me</span>
        </motion.h2>

        <p className="text-gray-400 mb-10 sm:mb-12 text-base sm:text-lg px-2">
          I believe technology has the power to make life easier and I want to
          be part of that change
        </p>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-start md:items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left space-y-4 px-2"
          >
            <h3 className="text-2xl font-semibold text-primary">
              I'm Noor, a Computer Science Student
            </h3>
            <p className="text-gray-500 leading-relaxed">
              I’m currently pursuing my Bachelor’s degree in Computer Science
              and Engineering. I’ve completed my SSC and HSC and have always
              been passionate about technology and learning how things work
              behind the screen.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I love working with modern web technologies like React, Firebase,
              MongoDB Tailwind CSS, and DaisyUI. My journey so far includes
              developing university projects, completing lab reports, and
              earning online certifications that enhance my technical and
              problem-solving skills.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Beyond coding, I enjoy learning new things every day and aim to
              become a professional full-stack developer in the near future.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-base-300/50 rounded-2xl p-6 sm:p-8 shadow-lg backdrop-blur-md border border-white/10 mx-auto w-full max-w-md"
          >
            <h4 className="text-xl font-semibold mb-6 text-primary">
              Personal Info
            </h4>

            <ul className="space-y-4 text-gray-400 text-left">
              <li className="flex items-center gap-3 flex-wrap">
                <User className="text-primary w-5 h-5 shrink-0" />
                <span>
                  Name:{" "}
                  <span className="font-semibold text-gray-500">
                    Abdul Hannan Noor
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 flex-wrap">
                <GraduationCap className="text-primary w-5 h-5 shrink-0" />
                <span>
                  Degree:{" "}
                  <span className="font-semibold text-gray-500">
                    B.Sc. in CSE (Ongoing)
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 flex-wrap">
                <MapPin className="text-primary w-5 h-5 shrink-0" />
                <span>
                  From:{" "}
                  <span className="font-semibold text-gray-500">
                    Bangladesh
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 flex-wrap">
                <Mail className="text-primary w-5 h-5 shrink-0" />
                <span>
                  Email:{" "}
                  <span className="font-semibold text-gray-500">
                    ahnoor232official@gmail.com
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.facebook.com/abdulhannann.noor"
                className="btn btn-primary btn-wide font-semibold"
              >
                Let’s Connect
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
