// import React from "react";
// import Marquee from "react-fast-marquee";
// import {
//   FaFacebook,
//   FaYoutube,
//   FaGithub,
//   FaLinkedin,
//   FaInstagram,
// } from "react-icons/fa";

// const LatestNews = () => {
//   return (
//     <div className="md:w-10/12 mb-8 mx-auto mt-6 flex flex-col items-center text-center shadow-xl rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10">
      
//       {/* Header */}
//       <h1 className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-bold py-4 w-full text-xl uppercase tracking-widest">
//         Find Me On Social Media
//       </h1>

//       {/* Marquee */}
//       <Marquee
//         className="px-6 py-6 bg-base-200/60 flex items-center"
//         pauseOnHover={true}
//         speed={50}
//       >
//         <div className="flex items-center gap-8">

//           {/* Facebook */}
//           <a
//             href="https://web.facebook.com/abdulhannann.noor/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-3 rounded-full bg-white/70 hover:bg-blue-100 transition-all duration-300 shadow-sm hover:shadow-md"
//           >
//             <FaFacebook className="text-blue-600 text-3xl group-hover:scale-125 transition-transform duration-300" />
//           </a>

//           {/* YouTube */}
//           <a
//             href="https://www.youtube.com/@ProgrammingHero"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-3 rounded-full bg-white/70 hover:bg-red-100 transition-all duration-300 shadow-sm hover:shadow-md"
//           >
//             <FaYoutube className="text-red-600 text-3xl group-hover:scale-125 transition-transform duration-300" />
//           </a>

//           {/* GitHub */}
//           <a
//             href="https://github.com/ahnoorwd"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-3 rounded-full bg-white/70 hover:bg-gray-200 transition-all duration-300 shadow-sm hover:shadow-md"
//           >
//             <FaGithub className="text-gray-800 text-3xl group-hover:scale-125 transition-transform duration-300" />
//           </a>

//           {/* LinkedIn */}
//           <a
//             href="https://www.linkedin.com/in/abdul-hannan-noor-5955a9315/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-3 rounded-full bg-white/70 hover:bg-blue-200 transition-all duration-300 shadow-sm hover:shadow-md"
//           >
//             <FaLinkedin className="text-blue-700 text-3xl group-hover:scale-125 transition-transform duration-300" />
//           </a>

//           {/* Instagram */}
//           <a
//             href="https://instagram.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group p-3 rounded-full bg-white/70 hover:bg-pink-100 transition-all duration-300 shadow-sm hover:shadow-md"
//           >
//             <FaInstagram className="text-pink-600 text-3xl group-hover:scale-125 transition-transform duration-300" />
//           </a>
//         </div>

//         {/* Text */}
//         <p className="text-lg text-gray-700 font-medium ml-8 whitespace-nowrap">
//           Follow me for latest projects, tutorials, and updates 🚀
//         </p>
//       </Marquee>
//     </div>
//   );
// };

// export default LatestNews;