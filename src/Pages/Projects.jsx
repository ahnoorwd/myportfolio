import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import carrerhub from "../assets/carrerhub.jpg";
import gameshub from "../assets/gameshublogoo.jpg";
import heroio from "../assets/heroioo.jpeg";
import gadgethaven from "../assets/GadgetHeaven.webp";
import ds from "../assets/Datastructure.jpg";

const Projects = () => {
  return (
    <section className="py-20 bg-base-200" id="projects">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* ---------------- React Projects Section ---------------- */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          React <span className="text-primary">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-20">
          {/* Project 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="group bg-base-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={carrerhub}
                alt="Bangla Career Hub"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg mb-3 text-gray-700 group-hover:text-primary transition">
                Bangla Career Hub
              </h3>
              <a
                href="https://taupe-sunshine-5998de.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                Visit Project <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="group bg-base-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={gameshub}
                alt="News Portal App"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg mb-3 text-gray-700 group-hover:text-primary transition">
                Games Hub
              </h3>
              <a
                href="https://gamehubb12a9.web.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                Visit Project <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Project 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="group bg-base-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={heroio}
                alt="Portfolio Website"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg mb-3 text-gray-700 group-hover:text-primary transition">
                Hero Io
              </h3>
              <a
                href="https://classy-cactus-2b1da3.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                Visit Project <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Project 4 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="group bg-base-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="overflow-hidden">
              <img
                src={gadgethaven}
                alt="Weather Dashboard"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg mb-3 text-gray-700 group-hover:text-primary transition">
                Gadget Haven
              </h3>
              <a
                href="https://nurvai232b10a8.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                Visit Project <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ---------------- Lab Reports Section ---------------- */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Academic <span className="text-primary">Research & Reports</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {/* Lab 1 */}
          <a
            href="https://docs.google.com/document/d/1aKr_lWWPQa02pFoFMI7rvRlHIYGrM1DnWdYc_M4olsc/edit?tab=t.0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-base-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 relative cursor-pointer"
            >
              <img
                src={ds}
                alt="Data Structure Lab"
                className="w-full h-52 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-black/10 transition duration-500 flex flex-col justify-center items-center text-white">
                <FileText className="w-8 h-8 mb-2 text-primary" />
                <h4 className="font-semibold text-lg">Memory Leak</h4>
              </div>
            </motion.div>
          </a>

          {/* Lab 2 */}
          <a
            href="https://example.com/oslab.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="bg-base-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 relative cursor-pointer"
            >
              <img
                src={""}
                alt="Operating System Lab"
                className="w-full h-52 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-black/10 transition duration-500 flex flex-col justify-center items-center text-white">
                <FileText className="w-8 h-8 mb-2 text-primary" />
                <h4 className="font-semibold text-lg">Operating System Lab</h4>
              </div>
            </motion.div>
          </a>

          {/* Lab 3 */}
          <a
            href="https://example.com/databaselab.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-base-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 relative cursor-pointer"
            >
              <img
                src={""}
                alt="Database Lab"
                className="w-full h-52 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-black/10 transition duration-500 flex flex-col justify-center items-center text-white">
                <FileText className="w-8 h-8 mb-2 text-primary" />
                <h4 className="font-semibold text-lg">Database Lab</h4>
              </div>
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
