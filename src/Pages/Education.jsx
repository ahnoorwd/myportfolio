import React from "react";
import { FaGraduationCap, FaSchool, FaUniversity } from "react-icons/fa";

const educationData = [
  {
    id: 1,
    title: "BSc in Computer Science & Engineering",
    institute: "Metropolitan University",
    session: "2023 – 2026",
    status: "Running",
    icon: <FaUniversity />,
  },
  {
    id: 2,
    title: "Higher Secondary Certificate (HSC)",
    institute: "Rangpani Captain Rashid School & College",
    session: "2020 – 2022",
    status: "Completed",
    icon: <FaGraduationCap />,
  },
  {
    id: 3,
    title: "Secondary School Certificate (SSC)",
    institute: "Rangpani Captain Rashid School & College",
    session: "2018 – 2020",
    status: "Completed",
    icon: <FaSchool />,
  },
];

const Education = () => {
  return (
    <section className="min-h-screen px-4 md:px-10 py-14 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] text-white">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Education Journey
        </h2>
        <p className="text-gray-400 mt-3">
          My academic background and ongoing studies
        </p>
      </div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto relative">
        
        {/* vertical line */}
        <div className="absolute left-5 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-full" />

        <div className="space-y-10">
          {educationData.map((edu) => (
            <div key={edu.id} className="relative flex items-start gap-6 group">
              
              {/* Icon circle */}
              <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                {edu.icon}
              </div>

              {/* Card */}
              <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <h3 className="text-xl font-semibold text-white">
                    {edu.title}
                  </h3>

                  <span
                    className={`badge ${
                      edu.status === "Running"
                        ? "badge-success"
                        : "badge-outline"
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <p className="text-blue-400 font-medium mt-2">
                  {edu.institute}
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  {edu.session}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;