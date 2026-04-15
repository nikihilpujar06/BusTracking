"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, Map, BusFront, ShieldCheck, Ticket, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function StudentLanding() {
  const router = useRouter();
  const containerRef = useRef(null);

  const handleStudentLoginClick = (e) => {
    e.preventDefault();
    
    const overlay = document.getElementById("bus-wipe-overlay");
    if (!overlay) return;

    const tl = gsap.timeline({
      onComplete: () => {
        router.push("/StudentLogin");
      }
    });

    tl.set(overlay, { x: "100vw", display: "flex", pointerEvents: "auto" })
      .to(overlay, {
        x: "0vw",
        duration: 1.2,
        ease: "power3.inOut"
      });
  };


  const topOverlayRef = useRef(null);
  const curtainsRef = useRef([]);
  const textRefs = useRef([]);
  const imageRef = useRef(null);
  const cardsRef = useRef(null);

  const addToTextRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Initial Setup
      gsap.set(curtainsRef.current, { height: "100%" });
      gsap.set(textRefs.current, { yPercent: 120, opacity: 0 });
      gsap.set(imageRef.current, { scale: 1.3, opacity: 0 });
      gsap.set(cardsRef.current, { opacity: 0, y: 50 });

      // Animate Curtains (sweeping up)
      tl.to(curtainsRef.current, {
        height: "0%",
        duration: 1.2,
        ease: "power4.inOut",
        stagger: 0.1,
      })
      .set(topOverlayRef.current, { display: "none" }) // Hide overlay layer after animation
      
      // Image scale down & reveal
      .to(imageRef.current, {
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power3.out"
      }, "-=0.9")
      
      // Text stagger reveal via clip mask/slide up
      .to(textRefs.current, {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.2)",
        stagger: 0.15,
      }, "-=1.5")
      
      // Feature cards fade up
      .to(cardsRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
      }, "-=0.8");

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* BUS WIPE TRANSITION OVERLAY */}
      <div 
        id="bus-wipe-overlay"
        className="fixed inset-y-0 left-0 w-[100vw] bg-blue-600 z-[100] translate-x-[100vw] hidden items-center pointer-events-none" 
      >
        <div className="absolute top-1/2 -translate-y-1/2 -left-28 w-32 flex justify-center opacity-100 z-[101]">
           <svg width="120" height="120" viewBox="0 0 64 64" fill="none" className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] scale-x-[-1]">
              <path d="M54 26H50V16C50 14.8954 49.1046 14 48 14H10C8.89543 14 8 14.8954 8 16V26H4C2.89543 26 2 26.8954 2 28V42C2 43.1046 2.89543 44 4 44H8.26758C9.07153 47.4526 12.2138 50 16 50C19.7862 50 22.9285 47.4526 23.7324 44H40.2676C41.0715 47.4526 44.2138 50 48 50C51.7862 50 54.9285 47.4526 55.7324 44H58C60.2091 44 62 42.2091 62 40V34L54 26Z" fill="currentColor"/>
              <circle cx="16" cy="44" r="4" fill="#2563eb"/>
              <circle cx="48" cy="44" r="4" fill="#2563eb"/>
              <path d="M50 26H52.5L58.5 32H50V26Z" fill="#2563eb"/>
              <rect x="12" y="18" width="10" height="8" rx="1" fill="#2563eb"/>
              <rect x="26" y="18" width="10" height="8" rx="1" fill="#2563eb"/>
              <rect x="40" y="18" width="8" height="8" rx="1" fill="#2563eb"/>
           </svg>
        </div>
      </div>

      {/* PAGE TRANSITION OVERLAY (Barba/GSAP Effect) */}
      <div ref={topOverlayRef} className="fixed inset-0 z-50 flex pointer-events-none">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            ref={(el) => (curtainsRef.current[i] = el)}
            className="w-1/5 h-full bg-blue-600 origin-top"
          />
        ))}
      </div>

      {/* HEADER */}
      <header className="absolute top-0 w-full z-40 px-8 py-6 flex justify-between items-center text-white">
        <div className="font-extrabold text-2xl tracking-tighter mix-blend-difference overflow-hidden flex items-center gap-2">
          <GraduationCap className="w-8 h-8" />
          <span className="inline-block" ref={addToTextRefs}>UniRide</span>
        </div>
        <nav className="hidden md:flex gap-8 font-medium mix-blend-difference">
          {["Home", "My Routes", "Campus Map", "Student Help"].map((item, idx) => (
            <div key={idx} className="overflow-hidden">
              <a href="#" className="inline-block hover:text-blue-200 transition-colors" ref={addToTextRefs}>
                {item}
              </a>
            </div>
          ))}
        </nav>
      </header>

      {/* HERO SECTION */}
      <main className="relative h-screen flex flex-col justify-center px-8 md:px-24">
        
        {/* Background Image Wrapper */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-slate-900/40 z-10" />
          <img 
            ref={imageRef}
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2070" 
            alt="Students on Campus" 
            className="w-full h-full object-cover origin-center"
          />
        </div>

        <div className="relative z-20 max-w-4xl pt-20 text-white">
          <div className="overflow-hidden mb-4">
            <h1 ref={addToTextRefs} className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1]">
              Never Miss
            </h1>
          </div>
          <div className="overflow-hidden mb-6">
            <h1 ref={addToTextRefs} className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Your Class.
            </h1>
          </div>
          <div className="overflow-hidden max-w-2xl mb-12">
            <p ref={addToTextRefs} className="text-xl md:text-2xl font-light text-slate-300">
              The ultimate student transit experience. Track your campus buses in real-time and scan your digital student ID effortlessly.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 overflow-hidden">
            <div ref={addToTextRefs}>
              <button 
                onClick={handleStudentLoginClick}
                className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(59,130,246,0.4)] cursor-pointer"
              >
                Student Login 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div ref={addToTextRefs}>
              <Link href="/StudentTransit">
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold rounded-full transition-all flex items-center gap-2">
                  Live Campus Map <Map className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* QUICK FEATURES (Scrolls up overlapping hero) */}
      <section className="relative z-30 -mt-24 px-8 md:px-24 pb-24">
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<BusFront className="w-8 h-8 text-blue-500" />}
            title="Track Your Ride"
            desc="See exactly where your campus shuttle is right now. Time your walk to the bus stop perfectly."
          />
          <FeatureCard 
            icon={<Ticket className="w-8 h-8 text-cyan-500" />}
            title="Digital Student Pass"
            desc="Your phone is your ticket. Access your secure, dynamic QR code to board instantly."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-emerald-500" />}
            title="Dorm to Class"
            desc="Get daily alerts for routes matching your actual university schedule. Travel safe!"
          />
        </div>
      </section>

      {/* DETAILED DESCRIPTION SECTION */}
      <section className="relative z-10 bg-white px-8 md:px-24 py-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight">
              Designed entirely around your student lifestyle.
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              We know that getting around a massive university campus can be chaotic. Between late-night study sessions at the library, back-to-back classes across different faculties, and erratic shuttle schedules—you need a transit system that actually works for you.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              <strong className="text-slate-800 font-bold">UniRide</strong> is built to eliminate the guesswork. Our ecosystem integrates directly with university servers to provide you with split-second GPS tracking updates, customized routing that learns your daily class schedule, and a fully digital ecosystem so you never have to fumble for a physical ID card again.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-100">
              <div>
                <h4 className="text-4xl font-extrabold text-blue-600 mb-2">99%</h4>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">On-Time Accuracy</p>
              </div>
              <div>
                <h4 className="text-4xl font-extrabold text-cyan-500 mb-2">15k+</h4>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Active Students</p>
              </div>
            </div>
          </div>

          {/* Decorative Image/Pattern */}
          <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply z-10" />
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071"
              alt="Students socializing and studying"
              className="w-full h-full object-cover"
            />
            {/* Glass Badge */}
            <div className="absolute bottom-8 left-8 bg-white/20 backdrop-blur-xl border border-white/50 p-6 rounded-2xl z-20 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
              <p className="font-bold text-white text-xl">"A lifesaver."</p>
              <p className="text-blue-100 text-sm mt-1">- University Gazette</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/50 p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}
