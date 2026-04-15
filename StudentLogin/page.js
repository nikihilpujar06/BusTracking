"use client";
import { useEffect, useState } from "react";

export default function TransitPortal() {
  const text = "WELCOME BACK!";
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  // ⌨️ Typewriter Effect (React version)
  useEffect(() => {
    let i = 0;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText((prev) => prev + text.charAt(i));
          i++;
        } else {
          clearInterval(interval);
          setShowCursor(false);
        }
      }, 80);
    }, 1200);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className="min-h-screen text-white relative font-sans flex flex-col justify-between"
      style={{
        backgroundImage:
          "url('https://media.gettyimages.com/id/1417666173/photo/junior-high-students-wait-at-school-bus-stop.jpg?s=612x612&w=0&k=20&c=zQ15R3tg-aTqVQZOiGh7VmXpdYprAiwJtJwKQJrV1AE=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* 🌑 Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 z-0"></div>

      {/* MAIN */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full">

        {/* HEADER */}
        <div className="text-center mb-8 w-full max-w-md animate-[slideUpFade_0.8s_ease-out_forwards]">
          <div className="inline-flex items-center justify-center bg-blue-500 rounded-full p-4 mb-5 shadow-[0_0_20px_rgba(21,131,228,0.4)]">
            🚌
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Transit Flow
          </h1>

          <p className="text-blue-100 text-xs uppercase tracking-widest">
            Academic Transit Portal
          </p>
        </div>

        {/* GLASS CARD */}
        <div className="rounded-lg w-full max-w-md p-8 text-center border border-white/20 backdrop-blur-md bg-white/10 shadow-xl animate-[slideUpFade_0.8s_ease-out_forwards]">

          {/* ✨ TYPEWRITER */}
          <h2 className="text-2xl font-bold mb-2">
            {displayText}
            {showCursor && (
              <span className="animate-pulse text-gray-300">|</span>
            )}
          </h2>

          <p className="text-sm mb-6 text-gray-200">
            Access your academic routes instantly through SSO.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col gap-3 mb-6">

            <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
              Sign in with Google
            </button>

            <button className="w-full bg-black py-3 rounded-lg font-semibold border border-white/10 hover:bg-gray-900 transition">
              Sign in with GitHub
            </button>

          </div>

          {/* STATUS */}
          <div className="inline-flex items-center gap-2 bg-black/30 border border-white/20 rounded-full px-4 py-2 text-xs backdrop-blur">
            <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
            Campus South Terminal
          </div>

          {/* LINK */}
          <div className="mt-4">
            <a className="text-sm text-blue-200 hover:text-white">
              Trouble signing in?
            </a>
          </div>
        </div>

        {/* BADGES */}
        <div className="flex gap-4 mt-10">

          <span className="bg-white/10 border border-white/20 px-4 py-1 rounded-full text-xs backdrop-blur animate-[fadeInUp_0.6s_ease-out_0.6s_forwards] opacity-0">
            🔒 Secure SSO
          </span>

          <span className="bg-white/10 border border-white/20 px-4 py-1 rounded-full text-xs backdrop-blur animate-[fadeInUp_0.6s_ease-out_0.8s_forwards] opacity-0">
            📍 Live Tracking
          </span>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-4 px-6 flex justify-between text-xs text-gray-300 backdrop-blur bg-black/40 border-t border-white/10">
        <span>© 2026 Transit Flow</span>
        <div className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Support</span>
        </div>
      </footer>

      {/* 🎬 INTERNAL ANIMATIONS */}
      <style jsx global>{`
        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}