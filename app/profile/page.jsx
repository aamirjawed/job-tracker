"use client";

import { useState } from "react";
import { User, Building2, Briefcase, Pencil, Check, Mail, Phone, MapPin, Camera } from "lucide-react";

export default function ProfilePage() {
    const [editing, setEditing] = useState(false);

    const [profile, setProfile] = useState({
        name: "Aamir Jawed",
        email: "aamir@example.com",
        phone: "+91 98765 43210",
        location: "Bangalore, India",
        company: "Google",
        role: "Frontend Developer",
    });

    const handleChange = (field, value) => {
        setProfile({ ...profile, [field]: value });
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white p-6 relative overflow-hidden flex flex-col pt-24">
            {/* Background elements to match a premium feel */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-4xl mx-auto w-full relative z-10">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">My Profile</h1>
                        <p className="text-gray-400 mt-1">Manage your personal and professional details</p>
                    </div>

                    <button
                        onClick={() => setEditing(!editing)}
                        className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl transition-all font-medium text-sm w-full sm:w-auto cursor-pointer
                        ${editing
                                ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25 active:scale-95"
                                : "bg-white/5 hover:bg-white/10 text-white border border-white/10 active:scale-95"}`}
                    >
                        {editing ? <Check size={16} /> : <Pencil size={16} />}
                        {editing ? "Save Changes" : "Edit Profile"}
                    </button>
                </div>

                {/* PROFILE CARD */}
                <div className="bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">

                    {/* Inner subtle glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />

                    {/* AVATAR SECTION */}
                    <div className="flex flex-col sm:flex-row items-center gap-8 mb-10 pb-10 border-b border-white/10 relative">
                        <div className="relative group shrink-0">
                            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                                <div className="w-full h-full rounded-full bg-[#020617] flex items-center justify-center overflow-hidden">
                                    <span className="text-4xl font-bold text-white">
                                        {profile.name ? profile.name.charAt(0).toUpperCase() : "?"}
                                    </span>
                                </div>
                            </div>
                            {editing && (
                                <button className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full border-4 border-[#0f172a] hover:bg-blue-500 transition-colors cursor-pointer group-hover:scale-110">
                                    <Camera size={14} className="text-white" />
                                </button>
                            )}
                        </div>

                        <div className="text-center sm:text-left flex-1 w-full space-y-3">
                            {editing ? (
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider ml-1">Full Name</label>
                                    <input
                                        className="text-xl font-bold bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 w-full transition-all"
                                        value={profile.name}
                                        placeholder="Full Name"
                                        onChange={(e) => handleChange("name", e.target.value)}
                                    />
                                </div>
                            ) : (
                                <h2 className="text-3xl font-bold text-white">{profile.name}</h2>
                            )}

                            {editing ? (
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider ml-1">Professional Role</label>
                                    <input
                                        className="text-base text-gray-300 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 w-full transition-all"
                                        value={profile.role}
                                        placeholder="Professional Role"
                                        onChange={(e) => handleChange("role", e.target.value)}
                                    />
                                </div>
                            ) : (
                                <p className="text-xl text-blue-400 font-medium">{profile.role}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative">
                        {/* CONTACT INFO */}
                        <div className="space-y-6">
                            <h3 className="text-xs font-bold text-blue-400/80 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-[1px] bg-blue-400/30"></span>
                                Contact Information
                            </h3>

                            {/* EMAIL */}
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-all shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="text-xs font-semibold text-gray-500 mb-1 border-white/10 block">Email Address</label>
                                    {editing ? (
                                        <input
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all text-white placeholder-gray-500"
                                            value={profile.email}
                                            placeholder="your.email@example.com"
                                            onChange={(e) => handleChange("email", e.target.value)}
                                        />
                                    ) : (
                                        <p className="text-gray-300 text-sm font-medium truncate">{profile.email || "Not provided"}</p>
                                    )}
                                </div>
                            </div>

                            {/* PHONE */}
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-amber-400 group-hover:bg-amber-500/10 group-hover:border-amber-500/20 transition-all shrink-0">
                                    <Phone size={18} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Phone Number</label>
                                    {editing ? (
                                        <input
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-all text-white placeholder-gray-500"
                                            value={profile.phone}
                                            placeholder="+1 (555) 000-0000"
                                            onChange={(e) => handleChange("phone", e.target.value)}
                                        />
                                    ) : (
                                        <p className="text-gray-300 text-sm font-medium truncate">{profile.phone || "Not provided"}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* PROFESSIONAL INFO */}
                        <div className="space-y-6">
                            <h3 className="text-xs font-bold text-purple-400/80 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-[1px] bg-purple-400/30"></span>
                                Professional Details
                            </h3>

                            {/* COMPANY */}
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-purple-400 group-hover:bg-purple-500/10 group-hover:border-purple-500/20 transition-all shrink-0">
                                    <Building2 size={18} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Current Company</label>
                                    {editing ? (
                                        <input
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all text-white placeholder-gray-500"
                                            value={profile.company}
                                            placeholder="Company Name"
                                            onChange={(e) => handleChange("company", e.target.value)}
                                        />
                                    ) : (
                                        <p className="text-gray-300 text-sm font-medium truncate">{profile.company || "Not provided"}</p>
                                    )}
                                </div>
                            </div>

                            {/* LOCATION */}
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Location</label>
                                    {editing ? (
                                        <input
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white/10 transition-all text-white placeholder-gray-500"
                                            value={profile.location}
                                            placeholder="City, Country"
                                            onChange={(e) => handleChange("location", e.target.value)}
                                        />
                                    ) : (
                                        <p className="text-gray-300 text-sm font-medium truncate">{profile.location || "Not provided"}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}