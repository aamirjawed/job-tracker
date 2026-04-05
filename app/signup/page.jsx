"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signup } from "../../lib/services/auth";

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        currentCompany: "",
        role: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await signup(form)

            if (res.success) {
                router.push('/dashboard')
            } else {
                setError(res.error || "Something went wrong. Please try again.");
            }
        } catch (error) {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden md:mt-16 lg:mt-16">

            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-xl relative z-10">
                <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-8 sm:p-10 rounded-3xl shadow-2xl">
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            Create an Account
                        </h1>
                        <p className="text-gray-400 text-sm">
                            Join us to accelerate your career journey.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {/* NAME */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name <span className="text-blue-500">*</span></label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                            </div>

                            {/* PHONE */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">Phone Number <span className="text-blue-500">*</span></label>
                                <input
                                    type="tel"
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address <span className="text-blue-500">*</span></label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">Password <span className="text-blue-500">*</span></label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {/* CURRENT COMPANY */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">Current Company</label>
                                <input
                                    type="text"
                                    placeholder="Acme Corp (Optional)"
                                    className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    onChange={(e) => setForm({ ...form, currentCompany: e.target.value })}
                                />
                            </div>

                            {/* ROLE */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">Role</label>
                                <select
                                    className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 appearance-none bg-no-repeat"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                        backgroundPosition: `right 0.75rem center`,
                                        backgroundSize: `1.5em 1.5em`,
                                        paddingRight: `2.5rem`
                                    }}
                                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                                >
                                    <option value="" className="bg-[#020617] text-white">Select Role (Optional)</option>
                                    <option value="student" className="bg-[#020617] text-white">Student</option>
                                    <option value="professional" className="bg-[#020617] text-white">Professional</option>
                                </select>
                            </div>
                        </div>

                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3.5 rounded-xl font-semibold shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isLoading ? "Creating account..." : "Sign Up"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-400">
                            Already have an account?{" "}
                            <Link href="/signin" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}