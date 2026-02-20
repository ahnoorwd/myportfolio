import React from "react";
import { Trophy, Code, FileText, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const StatsSection = () => {
  const navigate = useNavigate();

  const stats = [
    {
      icon: <GraduationCap className="w-10 h-10 text-white" />,
      number: "3",
      title: "Academic Levels Completed",
      desc: "SSC, HSC and pursuing B.Sc. in CSE",
      gradient: "from-blue-600 via-indigo-600 to-purple-600",
      link: "/education",
    },
    {
      icon: <FileText className="w-10 h-10 text-white" />,
      number: "10+",
      title: "Lab Reports Done",
      desc: "Various university lab projects & reports",
      gradient: "from-green-500 via-emerald-500 to-lime-500",
      link: "/alllabreports",
    },
    {
      icon: <Trophy className="w-10 h-10 text-white" />,
      number: "5+",
      title: "Certificates Earned",
      desc: "Online courses & skill certifications",
      gradient: "from-yellow-500 via-orange-500 to-pink-500",
      link: "/certificates",
    },
    {
      icon: <Code className="w-10 h-10 text-white" />,
      number: "10+",
      title: "Projects & Assignments",
      desc: "Practical coding and web projects",
      gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
      link: "/project",
    },
  ];

  return (
    <section className="py-20 bg-base-200">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          My <span className="text-primary">Achievements</span>
        </motion.h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => navigate(item.link)}
              className={`cursor-pointer relative group p-8 rounded-2xl shadow-xl bg-gradient-to-br ${item.gradient} text-white transition-transform duration-300 hover:shadow-2xl hover:brightness-110`}
            >
              {/* Glow animation border */}
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

              <div className="flex flex-col items-center space-y-4 relative z-10">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                >
                  {item.icon}
                </motion.div>
                <motion.h3
                  whileInView={{ scale: [0.9, 1] }}
                  className="text-4xl font-extrabold drop-shadow-md"
                >
                  {item.number}
                </motion.h3>
                <p className="font-semibold text-lg">{item.title}</p>
                <p className="text-sm text-white/90">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
