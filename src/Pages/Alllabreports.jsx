import React from "react";
import { FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";

const reports = [
  {
    id: 1,
    title: "Data Structures Lab Report",
    semester: "Spring 2024",
    date: "12 Mar 2024",
    file: "DLD Lab-1 report.pdf",
  },
  {
    id: 2,
    title: "Database Logic Design",
    semester: "Spring 2024",
    date: "11 Apr 2024",
    file: "DLD Lab report-2docx.pdf",
  },
  {
    id: 3,
    title: "Operating Systems Lab Report",
    semester: "Fall 2023",
    date: "15 Nov 2023",
    file: "DLD Lab_3.pdf",
  },
];

const Alllabreports = () => {
  return (
    <div className="w-11/12 md:w-10/12 mx-auto my-10">
      
      {/* Heading */}
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        All Lab Reports
      </h2>

      {/* Table container */}
      <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-xl bg-white/5 backdrop-blur-md">
        <table className="table w-full">
          
          {/* Head */}
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Semester</th>
              <th>Date</th>
              <th className="text-center">Report</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {reports.map((report, index) => (
              <tr
                key={report.id}
                className="hover:bg-white/10 transition-all duration-300"
              >
                <td className="font-semibold">{index + 1}</td>

                <td className="font-medium">{report.title}</td>

                <td>
                  <span className="badge md:badge-outline">
                    {report.semester}
                  </span>
                </td>

                <td className="text-gray-400">{report.date}</td>

                <td className="text-center">
                  <a
                    href={report.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white hover:scale-105 hover:shadow-lg transition-all duration-300"
                  >
                    <FaFilePdf />
                    View
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Alllabreports;