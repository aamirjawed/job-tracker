"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, QrCode, CreditCard, User } from "lucide-react";

const navItems = [
  { name: "Home", icon: Home, href: "/" },
  { name: "Dashboard", icon: Layers, href: "/dashboard" },
  // { name: "Saved", icon: QrCode },
  // { name: "Analytics", icon: CreditCard },
  { name: "Profile", icon: User, href: "/profile" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* 🔵 Desktop Navbar (Top) */}
      <div className="hidden md:flex fixed top-0 left-0 w-full z-50 
        bg-gradient-to-r from-[#0f172a]/90 to-[#020617]/90 
        backdrop-blur-xl border-b border-white/10">

        <div className="max-w-7xl mx-auto w-full flex justify-between items-center px-6 h-16 text-white">

          <Link href="/" className="text-lg font-semibold tracking-wide">
            JobTracker
          </Link>

          <div className="flex gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <Icon
                    size={20}
                    className={
                      isActive ? "text-blue-400" : "text-gray-400 group-hover:text-gray-200"
                    }
                  />
                  <span
                    className={
                      isActive
                        ? "text-blue-400 font-medium"
                        : "text-gray-400 group-hover:text-gray-200"
                    }
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 📱 Mobile Navbar - PREMIUM DESIGN */}
      <div className="md:hidden fixed bottom-6 inset-x-0 z-50 flex justify-center px-2">
        <div className="w-full max-w-sm bg-[#0f172a]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">

          <div className="flex items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-1 min-w-0 flex-col items-center justify-center relative py-3 transition-all duration-300"
                >
                  {/* ACTIVE BACKGROUND GLOW */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-1 bg-blue-500/10 rounded-xl z-0"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}

                  {/* ICON */}
                  <div className={`relative z-10 transition-transform duration-300 ${isActive ? "scale-110 -translate-y-1" : "scale-100"}`}>
                    <Icon
                      size={20}
                      className={`transition-colors duration-300 ${isActive ? "text-blue-400" : "text-gray-500"
                        }`}
                    />
                  </div>

                  {/* TEXT */}
                  <span
                    className={`text-[9px] mt-1 z-10 transition-all duration-300 uppercase tracking-tight text-center truncate w-full px-1 ${isActive
                      ? "text-blue-400 font-bold opacity-100"
                      : "text-gray-500 font-medium opacity-70"
                      }`}
                  >
                    {item.name}
                  </span>

                  {/* DOT INDICATOR */}
                  {isActive && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute top-1 w-1 h-1 bg-blue-400 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}