"use client";
import { useState } from "react";
import { Home, User, Bus, Mail, Phone, Globe, Award, BookOpen, Star, QrCode, MapPin, Clock, AlertCircle, Menu } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(true);
  return (
    <>
      <div 
        className="min-h-screen flex font-sans bg-cover bg-center bg-fixed relative text-slate-800"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2070')" }}
      >
        {/* Subtle overlay for better contrast without making it completely dark */}
        <div className="absolute inset-0 bg-indigo-900/40 backdrop-blur-[4px]"></div>

        {/* SIDEBAR */}
        <div className={`relative z-10 hidden md:flex flex-col p-4 bg-white/40 backdrop-blur-xl border-r border-white/30 shadow-2xl text-white transition-all duration-500 ease-in-out ${menuOpen ? "w-64" : "w-20 items-center overflow-hidden"}`}>
          <div className="flex items-center justify-between mb-8 w-full mt-2">
            <h2 className={`font-extrabold text-2xl tracking-wider text-white drop-shadow-md whitespace-nowrap transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0 w-0 hidden"}`}>POV OS</h2>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white drop-shadow-md shrink-0">
              <Menu size={24} />
            </button>
          </div>

          <NavItem icon={<Home />} label="Dashboard" href="/StudentLanding" isOpen={menuOpen} />
          <NavItem icon={<User />} label="Profile" href="/StudentProfile" active isOpen={menuOpen} />
          <NavItem icon={<Bus />} label="Transit" href="/StudentTransit" isOpen={menuOpen} />
        </div>

        {/* MAIN */}
        <div className="relative z-10 flex-1 flex flex-col h-screen overflow-y-auto">

          {/* TOPBAR */}
          <div className="sticky top-0 bg-white/30 backdrop-blur-2xl border-b border-white/30 px-8 py-4 flex justify-between items-center shadow-lg z-20">
            <h1 className="font-bold text-2xl text-white drop-shadow-md">Student Profile</h1>
            <input
              placeholder="Search..."
              className="px-5 py-2.5 rounded-full bg-white/40 border border-white/50 text-white placeholder-white/80 outline-none focus:bg-white/50 transition-all shadow-inner w-64"
            />
          </div>

          {/* CONTENT */}
          <div className="p-8 space-y-8 max-w-6xl mx-auto w-full pb-20">

            {/* PROFILE HIGHLIGHT CARD */}
            <div className="bg-white/40 backdrop-blur-xl border-2 border-white/50 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.2)] transition-all duration-300 relative overflow-hidden">
              
              {/* Highlight gradient glow behind important points */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300/30 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/30 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="relative">
                  <img src="https://i.pravatar.cc/150?img=11" className="w-32 h-32 rounded-full border-4 border-white/80 shadow-2xl object-cover" />
                  <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white shadow-lg">
                    Active
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-4xl font-extrabold text-white drop-shadow-md mb-2">Ayaan Sharma</h2>
                  <p className="text-lg text-white/90 font-medium mb-6 flex items-center justify-center md:justify-start gap-2">
                    <BookOpen size={18} /> Computer Science Major
                  </p>

                  {/* HIGHLIGHTED IMPORTANT POINTS */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <HighlightBox icon={<Award size={20} className="text-yellow-300" />} title="GPA" value="3.92" highlight />
                    <HighlightBox icon={<Star size={20} className="text-purple-300" />} title="Rank" value="Top 5%" />
                    <HighlightBox icon={<Home size={20} className="text-blue-200" />} title="Dorm" value="Block C" />
                    <HighlightBox icon={<Bus size={20} className="text-green-300" />} title="Pass" value="Premium" />
                  </div>
                </div>
              </div>

              {/* PROGRESS - DYNAMIC BAR */}
              <div className="mt-8 bg-white/20 rounded-2xl p-5 border border-white/30 backdrop-blur-sm shadow-inner relative z-10">
                <div className="flex justify-between items-end mb-3">
                  <p className="text-white font-semibold text-lg tracking-wide uppercase">Degree Progress</p>
                  <p className="text-white font-bold bg-indigo-500/80 px-3 py-1 rounded-lg text-sm border border-indigo-400 shadow-md">102 / 120 Units</p>
                </div>
                <div className="w-full bg-black/30 rounded-full h-5 overflow-hidden shadow-inner border border-white/10">
                  <div className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 h-full w-[85%] relative shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                    <div className="absolute inset-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]"></div>
                  </div>
                </div>
              </div>

              {/* CONTACT INFO */}
              <div className="mt-8 flex flex-wrap gap-4 text-white hover:z-20 relative">
                <Contact icon={<Mail />} text="ayaan.s@university.edu" />
                <Contact icon={<Phone />} text="+91 9876543210" />
                <Contact icon={<Globe />} text="ayaansharma.dev" />
              </div>
            </div>

            {/* BOARDING PASS ONLY */}
            <h3 className="text-2xl font-extrabold text-white drop-shadow-md mb-2 mt-4"><QrCode className="inline mb-1 mr-2"/> Your Boarding Pass</h3>
            <div className="max-w-sm">

              {/* DIGITAL PASS (QR) & STATUS */}
              <div className="bg-white/40 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-xl relative flex flex-col items-center justify-center overflow-hidden transition-transform hover:-translate-y-1">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <QrCode size={150} />
                </div>
                <h4 className="font-bold text-xl text-white mb-4 z-10 w-full text-left">Digital Boarding Pass</h4>
                <div className="bg-white p-4 rounded-2xl shadow-inner mb-4 z-10 hover:scale-105 transition-all cursor-pointer">
                  {/* Mock QR Code */}
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=StudentPass:AyaanSharma:Valid" alt="QR Code" className="w-32 h-32" />
                </div>
                <div className="w-full text-center z-10">
                  <p className="text-white/90 text-sm font-medium mb-1">Pass ID: UNV-9876-4321</p>
                  <p className="text-green-300 font-extrabold text-lg flex items-center justify-center gap-1">
                    <Award size={18}/> VALID UNTIL 2027
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slide {
          0% { background-position: 0 0; }
          100% { background-position: 20px 0; }
        }
      `}} />
    </>
  );
}

/* ---------------- COMPONENTS ---------------- */

function NavItem({ icon, label, active, href, isOpen = true }) {
  return (
    <Link href={href || "#"} className="w-full mb-2 block">
      <div className={`flex items-center gap-4 ${isOpen ? "px-5" : "px-0 justify-center"} py-3 rounded-xl cursor-pointer transition-all duration-300 ${active ? "bg-white/30 border border-white/40 font-bold shadow-md" : "hover:bg-white/20 text-white/80 hover:text-white"}`}>
        <div className="shrink-0">{icon}</div>
        <span className={`text-lg whitespace-nowrap transition-all duration-300 ${isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"}`}>
          {label}
        </span>
      </div>
    </Link>
  );
}

function HighlightBox({ icon, title, value, highlight }) {
  return (
    <div className={`p-4 rounded-2xl border transition-all hover:-translate-y-1 ${highlight ? "bg-indigo-600/40 border-indigo-400/60 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-black/20 border-white/20"}`}>
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">{title}</span>
      </div>
      <p className="font-extrabold text-xl text-white drop-shadow-md">{value}</p>
    </div>
  );
}

function Contact({ icon, text }) {
  return (
    <div className="flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl text-sm font-medium border border-white/30 shadow-sm hover:bg-white/30 transition-colors cursor-pointer">
      <span className="text-white/80">{icon}</span>
      {text}
    </div>
  );
}

function StopItem({ name, status, highlight }) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full border-2 border-white/80 shadow-md z-10 ${highlight ? "bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" : "bg-black/30"}`} />
        <div className="w-0.5 h-full bg-white/20 absolute top-4 -bottom-4 -z-0" />
      </div>
      <div className={`flex-1 p-3 rounded-xl border ${highlight ? "bg-white/30 border-white/50 backdrop-blur-md" : "bg-black/10 border-transparent"}`}>
        <p className={`font-bold ${highlight ? "text-white" : "text-white/70"}`}>{name}</p>
        <p className={`text-xs ${highlight ? "text-blue-100" : "text-white/50"}`}>{status}</p>
      </div>
    </div>
  );
}