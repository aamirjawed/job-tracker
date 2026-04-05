"use client";


export default function Footer() {
  return (
    <footer className="bg-[#020617] text-white border-t border-white/10 pt-20 pb-32 md:pb-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        
        {/* LOGO + DESC */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            JobTracker
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The ultimate companion for your career journey. Track applications, manage resumes, and land your dream job with ease.
          </p>
          <div className="flex gap-4">
             {["Twitter", "GitHub", "LinkedIn"].map((social) => (
               <div key={social} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-gray-500 hover:text-blue-400 hover:border-blue-400/50 cursor-pointer transition-all">
                 {social[0]}
               </div>
             ))}
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-bold text-white mb-6">Product</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            {["Dashboard", "Add Job", "Resumes", "Analytics"].map(link => (
              <li key={link} className="hover:text-blue-400 transition cursor-pointer">{link}</li>
            ))}
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h3 className="font-bold text-white mb-6">Resources</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
             {["Docs", "Privacy Policy", "Terms", "Support"].map(link => (
              <li key={link} className="hover:text-blue-400 transition cursor-pointer">{link}</li>
            ))}
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
          <h3 className="font-bold text-white mb-4">Stay updated</h3>
          <p className="text-xs text-gray-400 mb-4">Get the latest job search tips and updates.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs w-full min-w-0 focus:outline-none focus:border-blue-500 transition" />
            <button className="bg-blue-500 p-2 rounded-xl text-xs font-bold shrink-0">Go</button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} JobTracker. Built for careers.</p>
        <div className="flex gap-6">
          <span>Status: All systems go</span>
          <span>Version: 1.0.4</span>
        </div>
      </div>
    </footer>
  );
}