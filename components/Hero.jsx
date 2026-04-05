export default function Hero() {
  return (
    <section className="bg-[#020617] text-white flex items-center py-20 md:py-32 lg:py-48 transition-all overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center items-center">

        {/* LEFT CONTENT */}
        <div className="z-10">
          <p className="text-blue-400 font-medium mb-4 tracking-wider uppercase text-sm">
            Job Application Tracker
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] mb-8 tracking-tightest">
            Track & Organize <br className="hidden md:block" />
            Your Job Search
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg">
            Keep track of every job you apply to, manage resumes, and stay
            organized throughout your job search — all in one place.
          </p>

          {/* FEATURES */}
          <div className="space-y-5 mb-10">
            {[
              "Save and manage all your job applications",
              "Track which resume you used for each job",
              "Monitor application status in one dashboard"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 flex items-center justify-center bg-blue-500/10 rounded-full">
                  <span className="text-blue-400 text-sm">✔</span>
                </div>
                <p className="text-gray-300">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="bg-blue-500 hover:bg-blue-600 transition-all px-8 py-4 rounded-2xl font-bold text-lg shadow-blue-500/20 shadow-xl cursor-pointer">
            Get Started — It’s Free
          </button>
        </div>

        {/* RIGHT UI MOCK */}
        <div className="relative mt-12 md:mt-0">

          {/* Background Glow */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full"></div>

          {/* Main Card */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>

            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
              Recent Applications
            </h3>

            <div className="space-y-5">

              <div className="flex justify-between items-center bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition">
                <div>
                  <p className="font-semibold text-white">Frontend Dev</p>
                  <p className="text-xs text-gray-500">Google • 2h ago</p>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">Applied</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition">
                <div>
                  <p className="font-semibold text-white">Backend Dev</p>
                  <p className="text-xs text-gray-500">Amazon • 1d ago</p>
                </div>
                <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 rounded-full text-xs font-medium border border-yellow-400/20">Interview</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition">
                <div>
                  <p className="font-semibold text-white">Full Stack</p>
                  <p className="text-xs text-gray-500">Stripe • 3d ago</p>
                </div>
                <span className="px-3 py-1 bg-red-400/20 text-red-400 rounded-full text-xs font-medium border border-red-400/20">Rejected</span>
              </div>
            </div>
          </div>

          {/* Floating Resume Card */}
          <div className="absolute -bottom-10 -right-6 md:-left-10 md:bottom-20 bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl z-20 animate-bounce-slow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <span className="text-blue-400 text-xl">📄</span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Selected Resume</p>
                <p className="text-blue-400 font-bold">
                  frontend_v2.pdf
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}