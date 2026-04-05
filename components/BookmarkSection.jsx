"use client";

import { motion } from "framer-motion";

export default function BookmarkSection() {
  return (
    <section className="bg-[#020617] text-white flex items-center overflow-hidden relative mb-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-[0.8fr_1.2fr] gap-16 items-center">

        {/* UI MOCK (Left on desktop) */}
        <div className="relative order-2 md:order-1">
          {/* Background Glow */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full animate-pulse"></div>

          {/* Main Card */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Data Scientist - Product
                </h3>
                <p className="text-gray-400 text-sm">
                  San Francisco • Remote
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                <span className="text-blue-400">✨</span>
              </div>
            </div>

            <p className="text-gray-300 text-sm mb-8 leading-relaxed">
              Track job details, manage resumes, and keep everything organized
              in one place. Matches your skills by 85%!
            </p>

            {/* Skills Progress */}
            <div className="space-y-6 mb-8">
              {[
                { name: "React", percent: 80 },
                { name: "Node.js", percent: 70 }
              ].map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-blue-400 font-bold">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percent}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="bg-gradient-to-r from-blue-500 to-blue-400 h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl transition font-medium">
                Save
              </button>
              <button className="flex-1 bg-blue-500 hover:bg-blue-600 py-3 rounded-xl transition font-bold shadow-lg shadow-blue-500/20">
                Apply
              </button>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-8 -right-4 md:-left-8 md:bottom-12 bg-[#0f172a] border border-white/10 p-5 rounded-2xl shadow-2xl z-20 flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
              <span className="text-green-400">📄</span>
            </div>
            <div>
              <p className="text-xs text-gray-400">Resume Used</p>
              <p className="text-blue-400 font-bold">backend_v1.pdf</p>
            </div>
          </div>
        </div>

        {/* CONTENT (Right on desktop) */}
        <div className="order-1 md:order-2">
          <p className="text-blue-400 mb-4 font-semibold tracking-wider uppercase text-sm">
            Job Bookmarking
          </p>

          <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-black leading-[1.05] mb-8 tracking-tighter">
            Save Jobs Faster <br className="hidden md:block" />
            & Stay Organized
          </h2>

          <p className="text-gray-400 mb-10 text-lg md:text-xl max-w-lg leading-relaxed">
            Save job listings instantly from any site and track them in one unified place.
            Never lose track of your applications or resume versions again.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-2xl font-bold text-blue-400">1-Click</p>
              <p className="text-sm text-gray-400">Saving jobs</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-2xl font-bold text-purple-400">Smart</p>
              <p className="text-sm text-gray-400">Skill matching</p>
            </div>
          </div>

          <button className="bg-blue-500 hover:bg-blue-600 transition-all px-8 py-4 rounded-2xl font-bold text-lg shadow-blue-500/20 shadow-xl cursor-pointer">
            Start Saving Jobs
          </button>
        </div>

      </div>
    </section>
  );
}