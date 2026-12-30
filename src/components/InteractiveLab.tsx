"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  LockOpen,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  SlidersHorizontal,
  ShieldAlert,
  Car,
  Music2,
  Map as MapIcon,
  GripVertical,
  Bell,
} from "lucide-react";
import { COCKPIT_THEMES } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function InteractiveLab() {
  const [tab, setTab] = useState<"themes" | "air">("themes");

  // Theme lab state
  const [themeIdx, setThemeIdx] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [splitPct, setSplitPct] = useState(52);
  const splitBoxRef = useRef<HTMLDivElement | null>(null);
  const draggingSplit = useRef(false);

  // Kazevel Air interactive remote state
  const [volume, setVolume] = useState(22);
  const [muted, setMuted] = useState(false);
  const [source, setSource] = useState<"BT" | "LOCAL" | "RADIO" | "APP">("BT");
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [alarmFeedback, setAlarmFeedback] = useState<string>("");

  const activeTheme = COCKPIT_THEMES[themeIdx];

  const updateSplitFromPointer = (clientX: number) => {
    const box = splitBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(28, Math.min(72, Math.round(next))));
  };

  const triggerAlarm = (label: string) => {
    setAlarmFeedback(`Señal enviada: ${label}`);
    setTimeout(() => setAlarmFeedback(""), 2200);
  };

  return (
    <section id="laboratorio" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B8A] mb-3">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Laboratorio interactivo
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Pruébalo <span className="text-[#00E5FF]">aquí mismo.</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Manipula los 9 temas, arrastra el divisor de pantalla dividida o juega con el
            control táctil de Kazevel Air antes de instalar.
          </p>
        </div>

        {/* Mode Switch */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10">
            <button
              type="button"
              onClick={() => setTab("themes")}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-bold transition-all",
                tab === "themes"
                  ? "bg-[#FF2A54] text-white shadow-[0_0_20px_rgba(255,42,84,0.35)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Cabina Kazevel OS
            </button>
            <button
              type="button"
              onClick={() => setTab("air")}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-bold transition-all",
                tab === "air"
                  ? "bg-[#00E5FF] text-[#041016] shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Control Kazevel Air
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === "themes" ? (
            <motion.div
              key="themes"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="rounded-3xl glass-surface p-5 sm:p-8 border-white/15"
            >
              {/* Top Theme Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-lg font-extrabold text-white flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: activeTheme.accent }}
                    />
                    {activeTheme.name}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{activeTheme.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDarkMode((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-semibold text-white transition-colors"
                >
                  {darkMode ? (
                    <>
                      <Moon className="w-4 h-4 text-[#00E5FF]" /> Modo Noche
                    </>
                  ) : (
                    <>
                      <Sun className="w-4 h-4 text-amber-400" /> Modo Día
                    </>
                  )}
                </button>
              </div>

              {/* 9 Theme Selector Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {COCKPIT_THEMES.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeIdx(i)}
                    className={cn(
                      "px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2",
                      themeIdx === i
                        ? "bg-white/12 text-white border-white/35 scale-[1.02]"
                        : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                    )}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                    {t.name.split(" ")[0]}
                  </button>
                ))}
              </div>

              {/* Draggable Split-Screen Interactive Cockpit Preview */}
              <div
                ref={splitBoxRef}
                onPointerMove={(e) => {
                  if (draggingSplit.current) updateSplitFromPointer(e.clientX);
                }}
                onPointerUp={() => {
                  draggingSplit.current = false;
                }}
                onPointerLeave={() => {
                  draggingSplit.current = false;
                }}
                className="relative rounded-2xl overflow-hidden border border-white/15 select-none h-[320px] sm:h-[360px] flex"
                style={{
                  background: darkMode ? activeTheme.bgDark : activeTheme.bgLight,
                  color: darkMode ? "#F8FAFC" : "#0F172A",
                }}
              >
                {/* Fake Liquid Glass Top Bar */}
                <div
                  className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-5 py-1.5 rounded-full flex items-center gap-5 text-[11px] font-mono backdrop-blur-xl border"
                  style={{
                    background: darkMode ? "rgba(7,11,20,0.68)" : "rgba(255,255,255,0.72)",
                    borderColor: darkMode ? "rgba(255,255,255,0.18)" : "rgba(15,23,42,0.14)",
                  }}
                >
                  <span>⌂</span>
                  <span>⊞</span>
                  <span>↩</span>
                  <span className="font-bold">19:04</span>
                  <span style={{ color: activeTheme.secondary }}>BT</span>
                  <span style={{ color: activeTheme.accent }}>GPS</span>
                </div>

                {/* LEFT: Navigation Pane */}
                <div
                  className="h-full p-4 pt-14 flex flex-col justify-between transition-[width] duration-75"
                  style={{ width: `${splitPct}%` }}
                >
                  <div
                    className="flex-1 rounded-2xl border p-4 flex flex-col justify-between relative overflow-hidden"
                    style={{
                      background: darkMode ? "rgba(0,0,0,0.42)" : "rgba(255,255,255,0.62)",
                      borderColor: `${activeTheme.accent}55`,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5">
                        <MapIcon className="w-4 h-4" style={{ color: activeTheme.secondary }} />
                        Navegación
                      </span>
                      <span className="font-mono opacity-75">800 m</span>
                    </div>
                    <div className="my-auto py-3">
                      <div
                        className="h-2 rounded-full overflow-hidden"
                        style={{ background: darkMode ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)" }}
                      >
                        <div
                          className="h-full w-2/3 rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${activeTheme.accent}, ${activeTheme.secondary})`,
                          }}
                        />
                      </div>
                      <div className="mt-2 text-xs opacity-75">
                        Av. Amazonas → Gira a la derecha
                      </div>
                    </div>
                    <div className="text-[11px] font-mono opacity-70">
                      Arrastra el divisor central ↔ ({splitPct}%)
                    </div>
                  </div>
                </div>

                {/* DRAGGABLE HANDLE */}
                <button
                  type="button"
                  aria-label="Arrastrar divisor de pantalla dividida"
                  onPointerDown={(e) => {
                    draggingSplit.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  className="relative z-30 w-4 h-full flex items-center justify-center cursor-col-resize group shrink-0"
                >
                  <span
                    className="w-1.5 h-16 rounded-full transition-transform group-hover:scale-y-125"
                    style={{ backgroundColor: activeTheme.accent }}
                  />
                  <GripVertical className="w-3.5 h-3.5 absolute text-white drop-shadow" />
                </button>

                {/* RIGHT: Telemetry & Media Pane */}
                <div
                  className="h-full p-4 pt-14 flex flex-col gap-3 flex-1 min-w-0"
                >
                  <div
                    className="rounded-2xl border p-4 flex-1 flex flex-col justify-between"
                    style={{
                      background: darkMode ? "rgba(0,0,0,0.42)" : "rgba(255,255,255,0.62)",
                      borderColor: `${activeTheme.secondary}55`,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Music2 className="w-4 h-4 shrink-0" style={{ color: activeTheme.accent }} />
                        En reproducción
                      </span>
                      <span className="font-mono text-[10px] opacity-75">{source}</span>
                    </div>
                    <div className="my-2">
                      <div className="text-sm sm:text-base font-extrabold truncate">
                        Amanecer Nocturno
                      </div>
                      <div className="text-xs opacity-70 truncate">Kazevel Sound</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="rounded-xl px-2.5 py-2 bg-black/20">
                        <span className="opacity-65 block text-[10px]">ODO</span>
                        <strong>184,530 km</strong>
                      </div>
                      <div className="rounded-xl px-2.5 py-2 bg-black/20">
                        <span className="opacity-65 block text-[10px]">AUTONOMÍA</span>
                        <strong style={{ color: activeTheme.secondary }}>312 km</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="air"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="rounded-3xl glass-surface p-5 sm:p-8 border-[#00E5FF]/30"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Interactive Volume & Source Controller */}
                <div className="rounded-3xl bg-[#050912] border border-white/10 p-6 flex flex-col items-center">
                  <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400 mb-6">
                    <span>VOLUMEN DEL RADIO</span>
                    <span className="text-emerald-400">● CONECTADO</span>
                  </div>

                  <div
                    className="relative w-44 h-44 rounded-full flex flex-col items-center justify-center mb-6"
                    style={{
                      background: `conic-gradient(${
                        muted ? "#FF2A54" : "#00E5FF"
                      } ${(muted ? 0 : volume) * 2.5}%, rgba(255,255,255,0.08) 0%)`,
                    }}
                  >
                    <div className="w-36 h-36 rounded-full bg-[#070D19] flex flex-col items-center justify-center">
                      <span className="text-4xl font-extrabold text-white tabular-nums">
                        {muted ? "MUTE" : volume}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 mt-1">
                        {source}
                      </span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={volume}
                    onChange={(e) => {
                      setMuted(false);
                      setVolume(Number(e.target.value));
                    }}
                    className="w-full accent-[#00E5FF] cursor-pointer mb-5"
                    aria-label="Ajustar volumen simulado"
                  />

                  <div className="grid grid-cols-5 gap-2 w-full">
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      className={cn(
                        "py-2.5 rounded-xl border flex items-center justify-center transition-colors",
                        muted
                          ? "bg-[#FF2A54]/20 border-[#FF2A54] text-[#FF6B8A]"
                          : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                      )}
                      aria-label="Silenciar"
                    >
                      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    {(["BT", "LOCAL", "RADIO", "APP"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSource(s)}
                        className={cn(
                          "py-2.5 rounded-xl border text-[11px] font-bold transition-all",
                          source === s
                            ? "bg-[#00E5FF]/20 border-[#00E5FF] text-[#5CEEFF]"
                            : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Alarm Switch Demo (OFF by default!) */}
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">
                      Módulo de alarma <span className="text-[#5CEEFF]">100% opcional</span>
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      Viene <strong className="text-white">desactivado por defecto</strong>.
                      Si tu auto tiene alarma Bluetooth compatible, actívalo para desbloquear
                      los botones rápidos y el widget en tu teléfono.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setAlarmEnabled((v) => !v);
                      setAlarmFeedback("");
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-5 py-4 rounded-2xl border transition-all",
                      alarmEnabled
                        ? "bg-emerald-500/15 border-emerald-400/60"
                        : "bg-white/5 border-white/15"
                    )}
                  >
                    <span className="inline-flex items-center gap-3 text-sm font-bold text-white">
                      <ShieldAlert
                        className={cn(
                          "w-5 h-5",
                          alarmEnabled ? "text-emerald-400" : "text-slate-400"
                        )}
                      />
                      Alarma Bluetooth del vehículo
                    </span>
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-mono font-bold",
                        alarmEnabled
                          ? "bg-emerald-400 text-[#041610]"
                          : "bg-white/10 text-slate-300"
                      )}
                    >
                      {alarmEnabled ? "ACTIVADA" : "DESACTIVADA"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {alarmEnabled ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => triggerAlarm("Cerrar puertas")}
                            className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-[#FF2A54]/50 bg-[#FF2A54]/15 hover:bg-[#FF2A54]/25 text-white font-bold text-sm transition-all active:scale-95"
                          >
                            <Lock className="w-4 h-4 text-[#FF6B8A]" /> Cerrar
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerAlarm("Abrir puertas")}
                            className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-emerald-400/50 bg-emerald-400/15 hover:bg-emerald-400/25 text-white font-bold text-sm transition-all active:scale-95"
                          >
                            <LockOpen className="w-4 h-4 text-emerald-400" /> Abrir
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerAlarm("Abrir maletero")}
                            className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-[#00E5FF]/45 bg-[#00E5FF]/12 hover:bg-[#00E5FF]/22 text-white font-semibold text-sm transition-all active:scale-95"
                          >
                            <Car className="w-4 h-4 text-[#5CEEFF]" /> Maletero
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerAlarm("Sonar alarma")}
                            className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-amber-400/45 bg-amber-400/12 hover:bg-amber-400/22 text-white font-semibold text-sm transition-all active:scale-95"
                          >
                            <Bell className="w-4 h-4 text-amber-400" /> Alarma
                          </button>
                        </div>
                        {alarmFeedback && (
                          <div className="mt-3 text-center text-xs font-mono text-emerald-400">
                            ✓ {alarmFeedback} (demostración)
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-white/15 px-4 py-6 text-center text-xs text-slate-500">
                        Controles ocultos automáticamente mientras esté desactivada.
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
