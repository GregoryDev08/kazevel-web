"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Bell,
  Gauge,
  MapPin,
  Radio,
  Shield,
  Smartphone,
  Wifi,
} from "lucide-react";

export function SplitMergeShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Phase 1 (0 -> 0.25): joined as one unified system
  // Phase 2 (0.25 -> 0.65): separated left & right revealing live wireless bridge
  // Phase 3 (0.65 -> 1.0): glide back together to complement each other
  const osX = useTransform(scrollYProgress, [0, 0.2, 0.55, 0.85, 1], [0, -12, -88, -12, 0]);
  const osRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, -3, 0]);
  const airX = useTransform(scrollYProgress, [0, 0.2, 0.55, 0.85, 1], [0, 12, 88, 12, 0]);
  const airRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, 3, 0]);

  const bridgeOpacity = useTransform(scrollYProgress, [0.16, 0.35, 0.72, 0.9], [0, 1, 1, 0]);
  const bridgeScale = useTransform(scrollYProgress, [0.16, 0.4, 0.85], [0.75, 1, 0.85]);

  const labelJoinedOpacity = useTransform(scrollYProgress, [0, 0.22, 0.28], [1, 1, 0]);
  const labelSplitOpacity = useTransform(scrollYProgress, [0.28, 0.34, 0.68, 0.74], [0, 1, 1, 0]);
  const labelMergedOpacity = useTransform(scrollYProgress, [0.74, 0.82, 1], [0, 1, 1]);

  const auraOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.45, 0.95, 0.65]);

  return (
    <section
      id="ecosistema"
      ref={containerRef}
      className="relative h-[250vh] bg-[#060A12]"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden">
        {/* Ambient expanding aura */}
        <motion.div
          style={{ opacity: auraOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_50%,rgba(255,42,84,0.16),transparent_42%),radial-gradient(circle_at_65%_50%,rgba(0,229,255,0.16),transparent_42%)]"
        />

        {/* Dynamic phase headline */}
        <div className="relative z-20 text-center h-28 sm:h-24 w-full max-w-3xl mb-6 flex items-center justify-center">
          <motion.div style={{ opacity: labelJoinedOpacity }} className="absolute inset-x-0">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-slate-400">
              01 · Desliza para explorar
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">
              Dos aplicaciones. <span className="text-[#00E5FF]">Una sola identidad.</span>
            </h2>
          </motion.div>

          <motion.div style={{ opacity: labelSplitOpacity }} className="absolute inset-x-0">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#00E5FF]">
              02 · Se separan en dos mundos
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">
              <span className="text-[#FF6B8A]">Cabina</span> y{" "}
              <span className="text-[#5CEEFF]">bolsillo</span> conectados en vivo.
            </h2>
          </motion.div>

          <motion.div style={{ opacity: labelMergedOpacity }} className="absolute inset-x-0">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-emerald-400">
              03 · Se complementan al instante
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">
              Todo tu vehículo, <span className="text-[#FF6B8A]">siempre contigo.</span>
            </h2>
          </motion.div>
        </div>

        {/* Interactive Split/Merge Stage */}
        <div className="relative z-10 w-full max-w-5xl flex items-center justify-center">
          {/* Center Wireless Bridge (reveals when OS and Air split apart!) */}
          <motion.div
            style={{ opacity: bridgeOpacity, scale: bridgeScale }}
            className="hidden lg:flex flex-col items-center justify-center absolute z-0 w-72"
          >
            <div className="relative flex items-center justify-center w-24 h-24 rounded-full border border-[#00E5FF]/40 bg-[#07111F]/90 shadow-[0_0_50px_rgba(0,229,255,0.28)]">
              <Wifi className="w-9 h-9 text-[#00E5FF]" />
              <span className="absolute inset-0 rounded-full border border-[#FF2A54]/40 animate-ping" />
            </div>
            <div className="mt-4 flex flex-col gap-2 w-full">
              {[
                { icon: Bell, label: "Notificaciones y llamadas", color: "text-[#00E5FF]" },
                { icon: Radio, label: "Audio, fuentes y volumen", color: "text-[#FF6B8A]" },
                { icon: MapPin, label: "Estacionamiento y rutas", color: "text-emerald-400" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200"
                >
                  <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl items-center">
            {/* LEFT: Kazevel OS Card */}
            <motion.div
              style={{ x: osX, rotate: osRotate }}
              className="relative z-10 rounded-3xl p-6 glass-surface border-[#FF2A54]/40 glow-crimson"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <Image
                  src="/brand/kazevel_os_logo.png"
                  alt="Kazevel OS"
                  width={54}
                  height={54}
                  className="rounded-2xl border border-[#FF2A54]/60"
                />
                <div>
                  <h3 className="text-xl font-extrabold text-white">Kazevel OS</h3>
                  <p className="text-xs font-mono text-[#FF6B8A]">
                    RADIO ANDROID · CABINA
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 mb-4 bg-black">
                <Image
                  src="/brand/preview_sound_stage_open.webp"
                  alt="Vista real Kazevel OS Sound Stage Pro"
                  width={1024}
                  height={600}
                  className="w-full h-auto block"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-200">
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                  <Gauge className="w-4 h-4 text-[#FF2A54] shrink-0" />
                  10 temas + Video/Waze
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                  <Shield className="w-4 h-4 text-[#FF2A54] shrink-0" />
                  OBD-II Pro y Modo Robo
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Kazevel Air Card */}
            <motion.div
              style={{ x: airX, rotate: airRotate }}
              className="relative z-10 rounded-3xl p-6 glass-surface border-[#00E5FF]/40 glow-cyan"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <Image
                  src="/brand/kazevel_air_logo.png"
                  alt="Kazevel Air"
                  width={54}
                  height={54}
                  className="rounded-2xl border border-[#00E5FF]/60"
                />
                <div>
                  <h3 className="text-xl font-extrabold text-white">Kazevel Air</h3>
                  <p className="text-xs font-mono text-[#5CEEFF]">
                    APP MÓVIL · ENLACE
                  </p>
                </div>
              </div>

              {/* Real Kazevel Air v2.0 preview */}
              <div className="rounded-2xl border border-white/10 bg-[#050911] p-3 mb-4 flex items-center justify-center gap-3">
                <Image
                  src="/brand/preview_air_audio_v2.webp"
                  alt="Kazevel Air v2.0 Audio"
                  width={150}
                  height={266}
                  className="rounded-xl border border-[#00E5FF]/30 w-[45%] h-auto object-cover"
                />
                <Image
                  src="/brand/preview_air_auto_v2.webp"
                  alt="Kazevel Air v2.0 Auto"
                  width={150}
                  height={266}
                  className="rounded-xl border border-[#FF2A54]/30 w-[45%] h-auto object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-200">
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                  <Smartphone className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  Widgets de inicio
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                  <Bell className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  Respuestas rápidas
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
