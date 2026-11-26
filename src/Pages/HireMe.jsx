import React from "react";
import {
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaEnvelope,
} from "react-icons/fa";

const services = [
  {
    title: "Frontend Development",
    desc: "Modern responsive websites using React, Tailwind CSS and Next.js.",
    icon: <FaCode />,
  },
  {
    title: "UI/UX Implementation",
    desc: "Beautiful premium interfaces focused on user experience.",
    icon: <FaLaptopCode />,
  },
  {
    title: "Performance Optimization",
    desc: "Fast-loading scalable applications with clean architecture.",
    icon: <FaRocket />,
  },
];

const HireMe = () => {
  return (
    <section className="min-h-screen bg-[#070B14] text-white px-6 md:px-16 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm">
            Work With Me
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-black leading-tight">
            Let’s Build Your
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Dream Website
            </span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-slate-300 leading-8">
            I design and develop premium responsive web applications
            with modern technologies and elegant user experiences.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="/contact"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 font-semibold hover:scale-105 transition duration-300"
            >
              Start Project
            </a>

            <a
              href="/project"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold hover:bg-white/10 transition duration-300"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* Services */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl hover:-translate-y-2 transition duration-500"
            >
              <div className="text-4xl text-cyan-300">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 text-slate-300 leading-7">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Why Hire Me */}
        <div className="mt-28 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-cyan-300 uppercase tracking-[0.3em] text-sm">
              Why Choose Me
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight">
              I Create Premium
              <span className="block text-purple-400">
                Modern Experiences
              </span>
            </h2>

            <p className="mt-6 text-slate-300 leading-8">
              My focus is creating high-quality scalable frontend
              applications that are visually attractive, responsive,
              optimized and user friendly.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-cyan-400"></span>
                Clean & Maintainable Code
              </div>

              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-blue-400"></span>
                Fully Responsive Design
              </div>

              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-purple-400"></span>
                Modern UI/UX Focus
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-10 backdrop-blur-xl">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-5xl font-black text-cyan-300">
                  10+
                </h3>
                <p className="mt-2 text-slate-300">
                  Completed Projects
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-purple-300">
                  100%
                </h3>
                <p className="mt-2 text-slate-300">
                  Responsive Design
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-blue-300">
                  React
                </h3>
                <p className="mt-2 text-slate-300">
                  Main Technology
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-cyan-200">
                  Fast
                </h3>
                <p className="mt-2 text-slate-300">
                  Performance Focused
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-28 text-center rounded-3xl border border-white/10 bg-white/[0.03] p-14">
          <h2 className="text-4xl md:text-5xl font-black">
            Ready To Work Together?
          </h2>

          <p className="mt-6 text-slate-300 max-w-2xl mx-auto leading-8">
            Let’s create a modern high-performing website that helps
            your business grow and stand out.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-10 py-4 text-lg font-semibold hover:scale-105 transition duration-300"
          >
            <FaEnvelope />
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default HireMe;