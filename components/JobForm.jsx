"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";

export default function JobForm({ onAdd, onClose }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: "",
    resume: null,
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, resume: file });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      id: Date.now(),
      ...form,
      resume: form.resume?.name || "",
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-start justify-center z-[500] px-4 pt-10 pb-32 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      
      <div
        className="w-full max-w-lg bg-[#020617] border border-white/10 rounded-2xl p-6 shadow-[0_0_50px_rgba(37,99,235,0.3)] relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Add Job</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors group">
            <X className="text-gray-400 group-hover:text-white" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* COMPANY */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">Company Name</label>
            <input
              type="text"
              placeholder="e.g. Google"
              className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-gray-600"
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
              required
            />
          </div>

          {/* ROLE */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">Job Role</label>
            <input
              type="text"
              placeholder="e.g. Frontend Developer"
              className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-gray-600"
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
              required
            />
          </div>

          {/* RESUME UPLOAD */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">Resume / Portfolio</label>

            <label className="mt-1.5 flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group">
              
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="text-blue-400" size={24} />
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-gray-300">
                  {form.resume ? form.resume.name : "Click to upload PDF"}
                </p>
                <p className="text-xs text-gray-500 mt-1">Maximum file size: 10MB</p>
              </div>

              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {/* STATUS + DATE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">Status</label>
              <div className="relative">
                <select
                  className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 transition-all text-white appearance-none cursor-pointer"
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option className="bg-[#020617]" value="Applied">Applied</option>
                  <option className="bg-[#020617]" value="Interview">Interview</option>
                  <option className="bg-[#020617]" value="Rejected">Rejected</option>
                  <option className="bg-[#020617]" value="Offer">Offer</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">Applied Date</label>
              <input
                type="date"
                className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 transition-all text-white [color-scheme:dark]"
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />
            </div>

          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-white/10">
            
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all font-medium text-gray-400 hover:text-white text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl transition-all font-bold text-white shadow-lg shadow-blue-500/20 active:scale-95 text-sm"
            >
              Save Application
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}