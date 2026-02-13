"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 3 + Math.random() * 4,
    driftX: `${(Math.random() - 0.5) * 80}px`,
    driftY: `${-20 - Math.random() * 60}px`,
    duration: `${6 + Math.random() * 6}s`,
    delay: `${Math.random() * 6}s`,
    opacity: 0.15 + Math.random() * 0.25,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary-foreground/30 animate-particle-drift"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            // @ts-expect-error css custom properties
            "--drift-x": p.driftX,
            "--drift-y": p.driftY,
            "--duration": p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

function RouteLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
      aria-hidden="true"
      preserveAspectRatio="none"
      viewBox="0 0 1200 700"
    >
      <path
        d="M0 350 Q300 200 600 350 T1200 350"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="8 6"
        className="text-primary-foreground"
      />
      <path
        d="M0 450 Q400 300 800 450 T1200 350"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        className="text-primary-foreground"
      />
      <path
        d="M0 250 Q200 400 500 250 T1200 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 10"
        className="text-primary-foreground"
      />
      {/* Route dots */}
      <circle cx="150" cy="330" r="5" className="fill-primary-foreground/30" />
      <circle cx="600" cy="350" r="6" className="fill-primary-foreground/30" />
      <circle cx="900" cy="380" r="4" className="fill-primary-foreground/30" />
    </svg>
  );
}

function BusIcon() {
  return (
    <motion.div
      className="absolute bottom-16 right-[10%] hidden lg:block"
      animate={{ x: [0, 20, 0], y: [0, -6, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        width="80"
        height="50"
        viewBox="0 0 80 50"
        fill="none"
        className="text-primary-foreground/20"
        aria-hidden="true"
      >
        <rect x="5" y="8" width="65" height="28" rx="6" fill="currentColor" />
        <rect x="10" y="12" width="12" height="10" rx="2" fill="hsl(213, 75%, 50%)" opacity="0.5" />
        <rect x="26" y="12" width="12" height="10" rx="2" fill="hsl(213, 75%, 50%)" opacity="0.5" />
        <rect x="42" y="12" width="12" height="10" rx="2" fill="hsl(213, 75%, 50%)" opacity="0.5" />
        <rect x="0" y="32" width="75" height="4" rx="2" fill="currentColor" />
        <circle cx="20" cy="40" r="6" fill="currentColor" />
        <circle cx="20" cy="40" r="3" fill="hsl(213, 75%, 50%)" opacity="0.4" />
        <circle cx="55" cy="40" r="6" fill="currentColor" />
        <circle cx="55" cy="40" r="3" fill="hsl(213, 75%, 50%)" opacity="0.4" />
      </svg>
    </motion.div>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      style={{ background: "linear-gradient(145deg, hsl(213, 75%, 50%) 0%, hsl(215, 85%, 35%) 100%)" }}
    >
      {/* Background layer with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <RouteLines />
        <Particles />
        <BusIcon />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-7xl w-full px-6 pt-28 pb-20 md:pt-32 md:pb-24"
        style={{ y: textY }}
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-2 mb-6"
          >
            <MapPin className="h-4 w-4 text-primary-foreground/70" />
            <span className="text-sm font-medium text-primary-foreground/70 tracking-wide uppercase">
              Layanan Bus Terpercaya
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary-foreground leading-tight text-balance"
          >
            Perjalanan Nyaman,{" "}
            <span className="text-primary-foreground/80">Harga Terjangkau</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="mt-6 text-lg text-primary-foreground/70 leading-relaxed max-w-lg"
          >
            Pesan tiket bus antarkota dengan mudah dan cepat. Nikmati perjalanan
            yang aman, nyaman, dan tepat waktu ke seluruh tujuan favorit Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#pesan"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-card px-7 py-3.5 text-sm font-semibold text-foreground shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              Pesan Tiket
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#harga"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/25 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Lihat Harga
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center gap-6 text-primary-foreground/50 text-sm"
          >
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
              50+ Rute Tersedia
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
              10.000+ Penumpang
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
              Keberangkatan Setiap Hari
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
