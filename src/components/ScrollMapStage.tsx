"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Compass, Fuel, Gauge, MapPin, Navigation } from "lucide-react";

const WAYPOINTS = [
  { x: 110, y: 290, label: "Latacunga Centro" },
  { x: 255, y: 235, label: "Panamericana Norte" },
  { x: 430, y: 185, label: "Parque Cotopaxi" },
  { x: 615, y: 140, label: "Machachi" },
  { x: 760, y: 72, label: "Quito Sur" },
];

export function ScrollMapStage() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Normalized driving progress inside viewport
  const driveProgress = useTransform(scrollYProgress, [0.18, 0.82], [0, 1]);
  const pathLength = useTransform(driveProgress, [0, 1], [0.06, 1]);
  const mapTiltX = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [14, 4, -6]);
  const mapScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.94, 1, 0.96]);

  const [pct, setPct] = useState(0);
  useMotionValueEvent(driveProgress, "change", (v) => {
    setPct(Math.max(0, Math.min(1, v)));
  });

  // Interpolate vehicle position smoothly along piecewise line
  const segCount = WAYPOINTS.length - 1;
  const rawIdx = pct * segCount;
  const idx = Math.min(segCount - 1, Math.floor(rawIdx));
  const localT = rawIdx - idx;
  const p0 = WAYPOINTS[idx];
  const p1 = WAYPOINTS[idx + 1];
  const carX = p0.x + (p1.x - p0.x) * localT;
  const carY = p0.y + (p1.y - p0.y) * localT;
  const nextStop = WAYPOINTS[Math.min(WAYPOINTS.length - 1, idx + 1)].label;

  const speed = Math.round(58 + Math.sin(pct * Math.PI) * 34);
  const distLeft = Math.max(0, Math.round((1 - pct) * 84));
  const etaMin = Math.max(1, Math.round((1 - pct) * 72));
  const fuel = (32.4 - pct * 6.8).toFixed(1);

  return (
    <section
      id="mapa"
      ref={ref}
      className="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF] mb-3">
            <Navigation className="w-3.5 h-3.5" />
            Navegación reactiva al scroll
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Tu ruta se mueve <span className="text-[#FF6B8A]">contigo.</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Desliza hacia abajo y observa cómo el vehículo avanza por la ruta mientras
            la cabina actualiza velocidad, distancia restante y autonomía en tiempo real.
          </p>
        </div>

        <motion.div
          style={{
            rotateX: mapTiltX,
            scale: mapScale,
            transformPerspective: 1100,
          }}
          className="rounded-3xl glass-surface p-5 sm:p-8 border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        >
          {/* Live Telemetry Top Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="rounded-2xl bg-[#060B15]/90 border border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Gauge className="w-3.5 h-3.5 text-[#FF2A54]" /> VELOCIDAD
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white tabular-nums">
                {speed} <span className="text-xs text-slate-400">km/h</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#060B15]/90 border border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" /> RESTANTE
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white tabular-nums">
                {distLeft} <span className="text-xs text-slate-400">km</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#060B15]/90 border border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Compass className="w-3.5 h-3.5 text-emerald-400" /> ETA
              </div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400 tabular-nums">
                {etaMin} <span className="text-xs text-slate-400">min</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#060B15]/90 border border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Fuel className="w-3.5 h-3.5 text-amber-400" /> COMBUSTIBLE
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white tabular-nums">
                {fuel} <span className="text-xs text-slate-400">L</span>
              </div>
            </div>
          </div>

          {/* Interactive SVG Route Map */}
          <div className="relative rounded-2xl overflow-hidden bg-[#040812] border border-white/10">
            <svg
              viewBox="0 0 880 350"
              className="w-full h-auto block"
              role="img"
              aria-label="Mapa interactivo de ruta Latacunga a Quito"
            >
              <defs>
                <linearGradient id="routeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF2A54" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#00E5FF" />
                </linearGradient>
                <pattern id="mapGrid" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path
                    d="M 44 0 L 0 0 0 44"
                    fill="none"
                    stroke="rgba(148,163,184,0.08)"
                    strokeWidth="1"
                  />
                </pattern>
                <filter id="glowLine">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect width="880" height="350" fill="url(#mapGrid)" />

              {/* Decorative secondary city roads */}
              <path
                d="M 0 120 Q 220 90 420 150 T 880 190"
                fill="none"
                stroke="rgba(100,116,139,0.22)"
                strokeWidth="2"
              />
              <path
                d="M 160 0 L 210 350 M 490 0 L 450 350 M 690 0 L 720 350"
                fill="none"
                stroke="rgba(100,116,139,0.16)"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />

              {/* Base route track */}
              <path
                d="M 110 290 L 255 235 L 430 185 L 615 140 L 760 72"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Animated illuminated route progress */}
              <motion.path
                d="M 110 290 L 255 235 L 430 185 L 615 140 L 760 72"
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glowLine)"
                style={{ pathLength }}
              />

              {/* Waypoint pins */}
              {WAYPOINTS.map((wp) => (
                <g key={wp.label}>
                  <circle cx={wp.x} cy={wp.y} r="7" fill="#060A12" stroke="#94A3B8" strokeWidth="2.5" />
                  <text
                    x={wp.x}
                    y={wp.y + 26}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="12"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {wp.label}
                  </text>
                </g>
              ))}

              {/* Moving vehicle marker */}
              <g transform={`translate(${carX}, ${carY})`}>
                <circle r="22" fill="#00E5FF" opacity="0.2">
                  <animate attributeName="r" values="16;28;16" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.32;0.05;0.32" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle r="11" fill="#060A12" stroke="#00E5FF" strokeWidth="3.5" />
                <circle r="4" fill="#FF2A54" />
              </g>
            </svg>

            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3.5 py-2 rounded-xl bg-[#070C17]/90 border border-white/15 backdrop-blur-md text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="text-slate-400">Próximo punto:</span>
              <strong className="text-white">{nextStop}</strong>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            * Simulación visual interactiva. En tu vehículo, Kazevel OS integra Waze, Google Maps o mapa offline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
