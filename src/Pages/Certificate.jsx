import React from "react";
import { FileText, ExternalLink } from "lucide-react";
import certPdf from "../assets/certificate (1).pdf";
// import certificate2 from "../assets/certificate (1).pdf";
// import certificate3 from "../assets/";
// import certificate4 from "../assets/Generative AI Overview for Project Managers.pdf";

const certificates = [
  {
    id: 1,
    title: "Cybersecurity Awareness",
    issuer: "HP LIFE",
    file: certPdf,
  },
  {
    id: 2,
    title: "Introduction to Digital Business Skills",
    issuer: "HP Foundation",
    file: "/certificate (1).pdf",
  },
  {
    id: 3,
    title: "LinkedIn Marketing Solutions Fundamentals",
    issuer: "GrameenPhone Academy",
    file: "/certificate-linkedin-101.pdf",
  },
   {
    id: 4,
    title: "Generative AI Overview for Project Managers",
    issuer: "Project Management Institute",
    file: "/Generative AI Overview for Project Managers.pdf",
  },
];

const Certificate = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-6 md:px-16 py-16 overflow-hidden">
      {/* decorative background blur */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="text-center mb-14 relative">
        <h2 className="text-2xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
          AI & Machine Learning Certifications ⭐
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          Click any certificate to view the official PDF.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert) => (
          <a
            key={cert.id}
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/40 via-purple-500/30 to-indigo-500/40 hover:from-blue-500 hover:via-purple-500 hover:to-indigo-500 transition-all duration-500"
          >
            {/* inner card */}
            <div className="relative h-full w-full rounded-2xl bg-white/90 backdrop-blur-xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out">
              
              {/* hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-indigo-500/10"></div>

              {/* Icon */}
              <div className="flex items-center justify-center h-32 mb-4">
                <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg group-hover:scale-110 transition duration-300">
                  <FileText size={36} />
                </div>
              </div>

              {/* Text */}
              <div className="text-center relative">
                <h3 className="text-lg font-semibold text-gray-800">
                  {cert.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {cert.issuer}
                </p>

                {/* View hint */}
                <div className="flex items-center justify-center gap-1 text-blue-600 text-xs mt-3 opacity-0 group-hover:opacity-100 transition">
                  <span>View Certificate</span>
                  <ExternalLink size={14} />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Certificate;
