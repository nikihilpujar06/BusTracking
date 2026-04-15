"use client";

import { useEffect, useRef, forwardRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import {
  ShieldCheck,
  Users,
  Activity,
  Settings,
  LogOut,
  BusFront,
  AlertTriangle,
  Radio,
  TerminalSquare,
  Waves,
  Clock3,
  Route,
  BellRing,
} from "lucide-react";

export default function AdminProfile() {
  const containerRef = useRef(null);
  const sidebarRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  const addToCards = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(sidebarRef.current, { xPercent: -100, opacity: 0 });
      gsap.set(headerRef.current, { y: -30, opacity: 0 });
      gsap.set(cardsRef.current, { y: 20, opacity: 0, scale: 0.96 });

      const tl = gsap.timeline();

      tl.to(sidebarRef.current, {
        xPercent: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      })
        .to(
          headerRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .to(
          cardsRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.06,
            duration: 0.5,
            ease: "back.out(1.1)",
          },
          "-=0.2"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen overflow-hidden bg-[linear-gradient(135deg,#dbeafe_0%,#e0e7ff_50%,#f3e8ff_100%)] font-sans text-slate-800"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-blue-300/30 blur-[120px]" />
        <div className="absolute right-[-6rem] top-40 h-[28rem] w-[28rem] rounded-full bg-purple-300/30 blur-[130px]" />
        <div className="absolute bottom-[-5rem] left-1/3 h-80 w-80 rounded-full bg-indigo-300/30 blur-[110px]" />
      </div>

      <aside
        ref={sidebarRef}
        className="z-10 flex w-20 flex-shrink-0 flex-col justify-between border-r border-indigo-200/50 bg-white/40 py-8 shadow-lg backdrop-blur-xl md:w-64"
      >
        <div>
          <div className="mb-10 flex items-center gap-3 px-6 text-indigo-900">
            <ShieldCheck className="h-8 w-8 text-indigo-600" />
            <span className="hidden text-xl font-black tracking-tight md:block">
              SYS_ADMIN
            </span>
          </div>

          <nav className="flex flex-col gap-2 px-3">
            <NavItem icon={<Radio className="h-5 w-5" />} label="Home" active />
            <NavItem icon={<TerminalSquare className="h-5 w-5" />} label="Console" href="/AdminConsole" />
          </nav>
        </div>

        <div className="px-3">
          <NavItem icon={<Settings className="h-5 w-5" />} label="Settings" />
          <NavItem icon={<LogOut className="h-5 w-5" />} label="Logout" />
        </div>
      </aside>

      <main className="z-10 flex flex-1 flex-col overflow-y-auto">
        <header
          ref={headerRef}
          className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-indigo-200/50 bg-white/40 px-8 shadow-sm backdrop-blur-xl"
        >
          <div>
            <h1 className="text-xl font-bold text-slate-800">System Overview</h1>
            <div className="mt-1 flex items-center gap-2 font-medium text-xs text-slate-600">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
              NODE: UNIRIDE-ALPHA // STATUS: OPTIMAL
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-indigo-200/50 bg-white/50 px-4 py-2 shadow-sm backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white shadow-md">
                AD
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-bold uppercase text-indigo-950">
                  Sarah Admin
                </p>
                <p className="font-mono text-xs text-indigo-600">
                  ID: 001-ALPHA
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8 p-8 pb-20 md:grid-cols-12 xl:grid-cols-12 max-w-7xl mx-auto w-full">
          {/* STATS STRIP */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-12 xl:grid-cols-4">
            <StatCard
              ref={addToCards}
              title="Active Shuttles"
              value="14/15"
              icon={<BusFront className="text-blue-600" />}
              color="bg-blue-100/60 border-blue-200 text-blue-900"
            />
            <StatCard
              ref={addToCards}
              title="Current Riders"
              value="1,204"
              icon={<Users className="text-indigo-600" />}
              color="bg-indigo-100/60 border-indigo-200 text-indigo-900"
            />
            <StatCard
              ref={addToCards}
              title="Network Latency"
              value="12ms"
              icon={<Activity className="text-emerald-600" />}
              color="bg-emerald-100/60 border-emerald-200 text-emerald-900"
            />
            <StatCard
              ref={addToCards}
              title="Critical Alerts"
              value="0"
              icon={<AlertTriangle className="text-rose-600" />}
              color="bg-rose-100/60 border-rose-200 text-rose-900"
            />
          </div>

          {/* MAIN RADAR/MAP */}
          <div
            ref={addToCards}
            className="group relative flex min-h-[450px] flex-col overflow-hidden rounded-3xl border border-indigo-200/60 bg-white/50 p-6 shadow-md backdrop-blur-xl md:col-span-7"
          >
            <div className="relative z-10 mb-6 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Live Network Radar
              </h3>
              <span className="rounded-full bg-indigo-600 px-3 py-1 font-mono text-xs font-bold text-white shadow-md">
                LIVE SYNC
              </span>
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-80">
              <div className="flex h-80 w-80 items-center justify-center rounded-full border border-indigo-300/40 bg-indigo-100/30">
                <div className="flex h-56 w-56 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-200/20">
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-indigo-400/50 bg-indigo-300/20 backdrop-blur-sm">
                    <div className="h-4 w-4 rounded-full bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.8)]" />
                    <div className="absolute left-1/2 top-1/2 h-44 w-44 origin-top-left animate-[spin_4s_linear_infinite] border-t border-indigo-500/40 rounded-full [background:conic-gradient(from_0deg_at_0_0,rgba(99,102,241,0)_0deg,rgba(99,102,241,0.15)_90deg,rgba(99,102,241,0)_90deg)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-auto grid flex-1 grid-cols-1 items-end gap-4 sm:grid-cols-3">
              <RouteStatus title="Route Alpha" status="Normal" tone="text-emerald-700 bg-white/60 border-emerald-200" />
              <RouteStatus title="Route Beta" status="Congested" tone="text-amber-700 bg-amber-50/80 border-amber-200" />
              <RouteStatus title="Route Gamma" status="Normal" tone="text-emerald-700 bg-white/60 border-emerald-200" />
            </div>
          </div>

          <div className="flex flex-col gap-6 md:col-span-5">
            <div
              ref={addToCards}
              className="rounded-3xl border border-indigo-200/60 bg-white/60 p-6 shadow-md backdrop-blur-xl"
            >
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                Quick Protocols
              </h3>
              <div className="space-y-4">
                <ActionButton label="Deploy Reserve Shuttle" accent="primary" />
                <ActionButton
                  label="Broadcast Mass Alert"
                  accent="warning"
                  trailing={<AlertTriangle className="h-4 w-4 text-rose-600" />}
                />
                <ActionButton
                  label="Override Driver Schedule"
                  accent="secondary"
                  trailing={<span className="text-lg font-black">{"->"}</span>}
                />
              </div>
            </div>

            <div
              ref={addToCards}
              className="flex flex-1 flex-col rounded-3xl border border-slate-700 bg-slate-800 p-6 shadow-xl backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  System Logs
                </h3>
                <TerminalSquare className="h-5 w-5 text-slate-400" />
              </div>
              <div className="relative flex-1 overflow-hidden rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-300 shadow-inner">
                <div className="space-y-3">
                  <FeedItem
                    icon={<Waves className="h-4 w-4" />}
                    time="[08:42:11]"
                    tone="text-indigo-400"
                    message="Telemetry mesh synchronized"
                  />
                  <FeedItem
                    icon={<BusFront className="h-4 w-4" />}
                    time="[08:43:05]"
                    tone="text-emerald-400"
                    message="BUS_04 entered Zone A"
                  />
                  <FeedItem
                    icon={<BellRing className="h-4 w-4" />}
                    time="[08:44:12]"
                    tone="text-amber-400"
                    message="Passenger spike detected at Stop 06"
                  />
                  <FeedItem
                    icon={<Route className="h-4 w-4" />}
                    time="[08:45:00]"
                    tone="text-indigo-400"
                    message="Route Beta recalculated"
                  />
                  <FeedItem
                    icon={<Clock3 className="h-4 w-4" />}
                    time="[08:45:02]"
                    tone="text-emerald-400"
                    message="Schedule override confirmed"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, href }) {
  const className = `flex w-full items-center gap-4 rounded-xl px-4 py-3 font-semibold transition-all ${
    active
      ? "bg-indigo-600 text-white shadow-md"
      : "text-slate-600 hover:bg-white/60 hover:text-indigo-900"
  }`;

  const content = (
    <>
      {icon}
      <span className="hidden text-sm md:block">{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <button className={className}>{content}</button>;
}

function ActionButton({ label, trailing, accent }) {
  let tones = "";
  if (accent === "primary") {
    tones = "bg-blue-600 text-white hover:bg-blue-700 shadow-sm border-transparent";
  } else if (accent === "warning") {
    tones = "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 shadow-sm";
  } else {
    tones = "bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100 shadow-sm";
  }

  return (
    <button
      className={`flex w-full items-center justify-between rounded-xl border px-5 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-md ${tones}`}
    >
      <span>{label}</span>
      <span>{trailing ?? <span className="text-xl">+</span>}</span>
    </button>
  );
}

function RouteStatus({ title, status, tone }) {
  return (
    <div className={`rounded-2xl border p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${tone}`}>
      <p className="mb-1 text-xs font-semibold uppercase opacity-70">{title}</p>
      <p className="font-mono font-bold">{status}</p>
    </div>
  );
}

function FeedItem({ icon, time, tone, message }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2">
      <div className="mt-0.5 text-slate-400">{icon}</div>
      <div className="space-y-1">
        <p className={`font-bold ${tone}`}>{time}</p>
        <p className="text-slate-300">{message}</p>
      </div>
    </div>
  );
}

const StatCard = forwardRef(
  ({ title, value, icon, color }, ref) => {
    return (
      <div
        ref={ref}
        className={`flex flex-col gap-4 rounded-3xl border p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${color}`}
      >
        <div className="flex items-start justify-between">
          <h4 className="text-sm font-bold uppercase tracking-wider opacity-80">
            {title}
          </h4>
          <div className="rounded-xl bg-white/60 p-2.5 shadow-sm backdrop-blur-md">
            {icon}
          </div>
        </div>
        <div>
          <p className="text-3xl font-black">{value}</p>
        </div>
      </div>
    );
  }
);

StatCard.displayName = "StatCard";

