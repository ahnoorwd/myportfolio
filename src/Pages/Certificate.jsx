import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ExternalLink,
  Award,
  ShieldCheck,
  Sparkles,
  X,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";

// import certPdf from "../assets/certificate (1).pdf";

/* =========================================================
   HOW TO ADD A NEW IMAGE CERTIFICATE
   1. Put your image in:  public/certificates/
      e.g. public/certificates/react-basics.jpg
   2. Add one object to the list below:
      {
        title: "React Basics",
        issuer: "Coursera",
        file: "/certificates/react-basics.jpg",
      },
   That's it. id, color and icon are optional and filled in
   automatically. Image or PDF is detected from the file
   extension (.jpg .jpeg .png .webp .gif → image, else PDF).
   ========================================================= */

const certificatesData = [

   {
    title: "Complete Web Development Course",
    issuer: "Programming Hero",
    file: "/completeDevelopmentCourse.jpg",
    color: "from-purple-400 to-fuchsia-500",
    icon: Sparkles,
  },

  {
    title: "Cybersecurity Awareness",
    issuer: "HP LIFE",
    file: "/Cybersecurity_HP_LIFE_Certificate.png",
    color: "from-cyan-400 to-blue-500",
    icon: ShieldCheck,
  },
  {
    title: "Introduction to Digital Business Skills",
    issuer: "HP Foundation",
    file: "/Business_Communication.png",
    color: "from-emerald-400 to-teal-500",
    icon: Award,
  },
  {
    title: "LinkedIn Marketing Solutions Fundamentals",
    issuer: "GrameenPhone Academy",
    file: "/certificate-linkedin.jpg",
    color: "from-blue-400 to-indigo-500",
    icon: FileText,
  },
  {
    title: "Data Analyst 101",
    issuer: "SimpliLearn|skillup",
    file: "/data_analist101_page-0001.jpg",
    color: "from-blue-400 to-indigo-500",
    icon: FileText,
  },
  {
    title: "Lookup Functions in Excel",
    issuer: "SimpliLearn|skillup",
    file: "/lookup_page-0001.jpg",
    color: "from-blue-400 to-indigo-500",
    icon: FileText,
  },

  {
    title: "Generative AI Overview for Project Managers",
    issuer: "Project Management Institute",
    file: "/Generative-AI-Overview-for-Project-Managers.jpg",
    color: "from-purple-400 to-fuchsia-500",
    icon: Sparkles,
  },
  {
    title: "Corporate Presentation Skills",
    issuer: "GrameenPhone Academy ",
    file: "/cooperatepresentationskill.jpg",
    color: "from-purple-400 to-fuchsia-500",
    icon: Sparkles,
  },

 

  /* ---------- Your new image certificates go here ---------- */
  // {
  //   title: "Your Certificate Title",
  //   issuer: "Issuer Name",
  //   file: "/certificates/your-image.jpg",
  // },
];

/* ---------- Helpers (no need to edit) ---------- */

const COLORS = [
  "from-cyan-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-blue-400 to-indigo-500",
  "from-purple-400 to-fuchsia-500",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
];

const isImageFile = (file = "") =>
  /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i.test(file);

const certificates = certificatesData.map((cert, index) => {
  const type = cert.type || (isImageFile(cert.file) ? "image" : "pdf");
  return {
    ...cert,
    id: cert.id ?? index + 1,
    type,
    color: cert.color || COLORS[index % COLORS.length],
    icon: cert.icon || (type === "image" ? ImageIcon : Award),
  };
});

/* ---------- Card ---------- */

const CertificateCard = ({ cert, index, onOpenImage }) => {
  const Icon = cert.icon;
  const isImage = cert.type === "image";

  // PDFs open in a new tab, images open in the popup viewer
  const linkProps = isImage
    ? {
        as: "button",
        type: "button",
        onClick: () => onOpenImage(cert),
      }
    : {
        href: cert.file,
        target: "_blank",
        rel: "noopener noreferrer",
      };

  const Wrapper = isImage ? motion.button : motion.a;
  const { as, ...props } = linkProps;

  return (
    <Wrapper
      {...props}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.1 }}
      viewport={{ once: true }}
      className="group relative flex min-h-[330px] w-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-7 text-left shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      {/* Glow */}
      <div
        className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${cert.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-45`}
      />
      <div
        className={`absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-gradient-to-br ${cert.color} opacity-10 blur-3xl transition-all duration-500 group-hover:opacity-30`}
      />

      {/* Top line */}
      <div
        className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${cert.color} transition-all duration-500 group-hover:w-full`}
      />

      <div className="relative z-10 flex h-full flex-1 flex-col">
        {/* Image preview (only for image certificates) */}
        {isImage ? (
          <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
            <img
              src={cert.file}
              alt={`${cert.title} certificate`}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 grid place-items-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
              <span className="grid h-11 w-11 scale-75 place-items-center rounded-full bg-white text-slate-950 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Maximize2 className="h-5 w-5" />
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-8 flex items-center justify-between">
            <div
              className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${cert.color} text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}
            >
              <Icon className="h-8 w-8" />
            </div>

            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 group-hover:bg-white group-hover:text-slate-950">
              <ExternalLink className="h-5 w-5" />
            </span>
          </div>
        )}

        <span
          className={`mb-5 w-fit rounded-full bg-gradient-to-r ${cert.color} px-4 py-1 text-xs font-bold text-white`}
        >
          Certificate #{cert.id}
        </span>

        <h3 className="text-xl font-black leading-tight text-white">
          {cert.title}
        </h3>

        <p className="mt-4 text-sm font-semibold text-slate-400">
          Issued by {cert.issuer}
        </p>

        <div className="mt-auto pt-7">
          <div className="flex items-center gap-3 text-sm font-bold text-slate-300">
            <span className={`h-px w-8 bg-gradient-to-r ${cert.color}`} />
            View Certificate
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

/* ---------- Popup viewer for image certificates ---------- */

const ImageLightbox = ({ cert, onClose }) => {
  // Close with Esc + stop background scrolling
  useEffect(() => {
    if (!cert) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
        >
          <motion.div
            className="relative w-full max-w-5xl"
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-white md:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Issued by {cert.issuer}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white hover:text-slate-950"
                  aria-label="Open in new tab"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white hover:text-slate-950"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <img
              src={cert.file}
              alt={`${cert.title} certificate`}
              className="max-h-[78vh] w-full rounded-2xl border border-white/10 bg-black/40 object-contain shadow-2xl"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Page ---------- */

const Certificate = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#070A13] px-6 py-24 text-white md:px-16">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Verified Learning
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
            A collection of my completed certifications, online courses and
            professional learning achievements.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {certificates.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              index={index}
              onOpenImage={setActiveImage}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-4xl rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl"
        >
          <Award className="mx-auto h-9 w-9 text-cyan-300" />

          <h3 className="mt-5 text-2xl font-black md:text-3xl">
            Always learning. Always improving.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            These certifications reflect my continuous effort to grow as a
            developer and improve my technical, digital and professional skills.
          </p>
        </motion.div>
      </div>

      {/* Image popup */}
      <ImageLightbox cert={activeImage} onClose={() => setActiveImage(null)} />
    </section>
  );
};

export default Certificate;