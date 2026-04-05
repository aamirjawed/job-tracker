"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import JobForm from "@/components/JobForm";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [open, setOpen] = useState(false);

  const addJob = (job) => {
    setJobs([job, ...jobs]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 pt-20 pb-32 md:pt-24 lg:pt-24">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10 relative z-30 w-full">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-500 px-6 py-2.5 rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95 font-semibold text-sm cursor-pointer relative z-40"
        >
          + Add Job
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-white/10 text-gray-400 text-xs md:text-sm uppercase tracking-wider">
              <tr>
                <th className="p-4 font-medium">Company</th>
                <th className="p-4 font-medium hidden md:table-cell transition-all">Role</th>
                <th className="p-4 font-medium hidden lg:table-cell">Resume</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium hidden md:table-cell">Date</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-20 text-gray-500">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                        <span className="text-2xl">📁</span>
                      </div>
                      <p>No job applications yet. Click "Add Job" to start tracking!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr
                    key={job.id}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-white whitespace-nowrap">{job.company}</span>
                        <span className="text-xs text-gray-500 md:hidden">{job.role}</span>
                      </div>
                    </td>
                    
                    <td className="p-4 hidden md:table-cell italic text-gray-300">
                      {job.role}
                    </td>

                    <td className="p-4 hidden lg:table-cell">
                      <div className="flex items-center gap-2 text-blue-400 hover:text-blue-300 cursor-pointer transition">
                        <span className="text-xs border-b border-blue-400/30 truncate max-w-[120px]">
                          {job.resume}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                        job.status === "Applied" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                        job.status === "Interview" ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                        job.status === "Rejected" ? "bg-red-500/10 text-red-500 border border-red-500/20" :
                        "bg-green-500/10 text-green-500 border border-green-500/20"
                      }`}>
                        {job.status}
                      </span>
                    </td>

                    <td className="p-4 text-sm text-gray-400 hidden md:table-cell">
                      {job.date}
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => deleteJob(job.id)}
                        className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all duration-300"
                        title="Delete application"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* FORM MODAL */}
      {open && (
        <JobForm
          onAdd={addJob}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}