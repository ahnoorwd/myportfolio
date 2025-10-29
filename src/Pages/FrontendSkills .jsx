import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

const frontendSkills = [
  { name: "React.js", level: 80, color: "bg-blue-500" },
  { name: "HTML", level: 95, color: "bg-orange-500" },
  { name: "CSS", level: 95, color: "bg-blue-300" },
  { name: "JavaScript", level: 85, color: "bg-yellow-400" },
  { name: "Tailwind CSS", level: 90, color: "bg-indigo-500" },
  { name: "DaisyUI", level: 95, color: "bg-pink-500" },
];

const FrontendSkills = () => {
  return (
    <section className="py-20 bg-base-200" id="frontend-skills">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Frontend <span className="text-primary">Skills</span>
        </motion.h2>

        <div className="space-y-6">
          {frontendSkills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex justify-between mb-1">
                <span className=" font-semibold">{skill.name}</span>
                <span className="text-gray-400 font-semibold">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-4">
                <div
                  className={`${skill.color} h-4 rounded-full transition-all duration-1000`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
       <Link
  to="/skills"
  className="inline-flex w-40 justify-center mt-4 items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-5 py-2 rounded-full shadow-lg transition-all duration-300"
>
  <ArrowLeft className="w-5 h-5" />
  Back
</Link>
      </div>
    </section>
  );
};

export default FrontendSkills;
