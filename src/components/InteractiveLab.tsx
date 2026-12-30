"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Bluetooth,
  BluetoothConnected,
  Car,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lock,
  LockOpen,
  Minus,
  Monitor,
  Moon,
  Music2,
  Navigation,
  Pause,
  Phone,
  Play,
  Plus,
  Radio,
  RotateCw,
  Settings,
  ShieldAlert,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Tablet,
  Volume2,
  VolumeX,
  Wifi,
  ArrowLeftRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeId =
  | "classic"
  | "luxury"
  | "split"
  | "retro"
  | "cyber"
  | "bento"
  | "overland"
  | "jdm"
  | "modular";

interface RealThemeSpec {
  id: ThemeId;
  short: string;
  name: string;
  desc: string;
  accent: string;
  bg?: string;
}

const REAL_THEMES: RealThemeSpec[] = [
  {
    id: "classic",
    short: "Clásico",
    name: "Kazevel OS (Clásico)",
    desc: "Auto centrado con luces reales día/noche, minimapa arriba a la izquierda, reloj/clima, dock lateral de 5 colores, onda musical y velocímetro con ODO/TRIP.",
    accent: "#FF2A54",
    bg: "/themes/fondo_corsa_noche.webp",
  },
  {
    id: "luxury",
    short: "Luxury",
    name: "Luxury OEM Minimalist",
    desc: "Estilo claro perlado tipo Porsche / Mercedes: dock vertical izquierdo, tarjeta central del vehículo y tarjetas Bento de cristal esmerilado.",
    accent: "#0284C7",
    bg: "/themes/bg_luxury.webp",
  },
  {
    id: "split",
    short: "Split 70/30",
    name: "Split-Drive Pro 70/30",
    desc: "Grafito oscuro con mapa protagonista (70%) a la izquierda y columna de telemetría, multimedia y accesos rápidos (30%) a la derecha.",
    accent: "#38BDF8",
    bg: "/themes/bg_split.webp",
  },
  {
    id: "retro",
    short: "Retro 80s",
    name: "Retro 80s Synthwave",
    desc: "Tablero digital ochentero con display de 7 segmentos, espectro de audio, deck estilo cassette y teclas LED neón.",
    accent: "#EC4899",
    bg: "/themes/bg_retro.webp",
  },
  {
    id: "cyber",
    short: "Cyber HUD",
    desc: "Cabina de competición: barra LED de velocidad GPS, HUD central luminoso, tarjetas tácticas e interruptores.",
    name: "Cyber-Motorsport HUD",
    accent: "#00E5FF",
    bg: "/themes/bg_cyber.webp",
  },
  {
    id: "bento",
    short: "AMOLED",
    name: "Bento AMOLED Pure Black",
    desc: "Negro puro para conducción nocturna: tarjetas modulares con bordes luminosos esmeralda y azul, sin reflejos.",
    accent: "#10B981",
    bg: "/themes/bg_bento.webp",
  },
  {
    id: "overland",
    short: "Overland",
    name: "Overland Tactical 4x4",
    desc: "Todoterreno negro mate y naranja táctico: altitud, brújula, coordenadas GPS, odómetro y reserva de combustible.",
    accent: "#F97316",
    bg: "/themes/bg_overland.webp",
  },
  {
    id: "jdm",
    short: "JDM",
    name: "JDM Midnight Street",
    desc: "Autopista nocturna japonesa con 3 relojes analógicos estilo Defi: velocidad, combustible y rendimiento.",
    accent: "#FF2A54",
    bg: "/themes/bg_jdm.webp",
  },
  {
    id: "modular",
    short: "Modular",
    name: "Modular Adaptive Glass",
    desc: "Adaptable a radio, tablet o celular (horizontal o vertical) con módulos reorganizables, día/noche automático y color de acento.",
    accent: "#00E5FF",
  },
];

const ACCENT_PRESETS = ["#00E5FF", "#FF2A54", "#10B981", "#F59E0B", "#A855F7"];

type DeviceMode = "radio" | "tablet" | "phone";

export function InteractiveLab() {
  const [section, setSection] = useState<"os" | "air">("os");

  // Kazevel OS state
  const [themeId, setThemeId] = useState<ThemeId>("classic");
  const [nightMode, setNightMode] = useState(true);
  const [accent, setAccent] = useState("#00E5FF");
  const [device, setDevice] = useState<DeviceMode>("radio");
  const [portrait, setPortrait] = useState(false);
  const [modOrder, setModOrder] = useState(["map", "clock", "media", "speed"]);

  // Kazevel Air state
  const [airTab, setAirTab] = useState<"control" | "apps" | "conn">("control");
  const [vol, setVol] = useState(24);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [source, setSource] = useState<"bt" | "local" | "radio" | "app">("bt");
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [alarmMsg, setAlarmMsg] = useState("");

  const activeTheme = REAL_THEMES.find((t) => t.id === themeId) || REAL_THEMES[0];

  const moveModule = (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= modOrder.length) return;
    const copy = [...modOrder];
    const tmp = copy[idx];
    copy[idx] = copy[next];
    copy[next] = tmp;
    setModOrder(copy);
  };

  const triggerAlarm = (label: string) => {
    setAlarmMsg(`Señal BLE enviada: ${label}`);
    setTimeout(() => setAlarmMsg(""), 2000);
  };

  // Screen frame sizing matching real Radio / Tablet / Phone proportions
  const frameClass = portrait
    ? "w-full max-w-[300px] aspect-[9/16] mx-auto"
    : device === "radio"
    ? "w-full aspect-[16/9]"
    : device === "tablet"
    ? "w-full max-w-[680px] aspect-[4/3] mx-auto"
    : "w-full max-w-[540px] aspect-[19/9] mx-auto";

  return (
    <section id="laboratorio" className="py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B8A] mb-3">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Simulador real del sistema
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Explora <span className="text-[#FF6B8A]">Kazevel OS</span> y{" "}
            <span className="text-[#00E5FF]">Kazevel Air</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Vistas basadas en los fondos y pantallas reales de ambas aplicaciones.
            Cambia de tema, gira a vertical/horizontal o prueba el control remoto de tu celular.
          </p>
        </div>

        {/* Main App Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10">
            <button
              type="button"
              onClick={() => setSection("os")}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-bold transition-all inline-flex items-center gap-2",
                section === "os"
                  ? "bg-[#FF2A54] text-white shadow-[0_0_20px_rgba(255,42,84,0.35)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <Monitor className="w-4 h-4" /> Kazevel OS (Radio / Tablet / Celular)
            </button>
            <button
              type="button"
              onClick={() => setSection("air")}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-bold transition-all inline-flex items-center gap-2",
                section === "air"
                  ? "bg-[#00E5FF] text-[#041016] shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <Smartphone className="w-4 h-4" /> Kazevel Air (App Móvil)
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {section === "os" ? (
            <motion.div
              key="os"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl glass-surface p-5 sm:p-7 border-white/15"
            >
              {/* Theme selector strip (all 9 real themes) */}
              <div className="flex flex-wrap gap-2 mb-5">
                {REAL_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5",
                      themeId === t.id
                        ? "bg-white/15 text-white border-white/40 scale-[1.03]"
                        : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                    )}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                    {t.short}
                  </button>
                ))}
              </div>

              {/* Active Theme Title + Device & Orientation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                <div className="max-w-xl">
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: activeTheme.accent }}
                    />
                    {activeTheme.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{activeTheme.desc}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Device format */}
                  <div className="inline-flex rounded-xl bg-white/5 border border-white/10 p-0.5">
                    {(
                      [
                        { id: "radio", label: "Radio", icon: Monitor },
                        { id: "tablet", label: "Tablet", icon: Tablet },
                        { id: "phone", label: "Celular", icon: Smartphone },
                      ] as const
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setDevice(d.id);
                          if (d.id === "radio") setPortrait(false);
                        }}
                        className={cn(
                          "px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors",
                          device === d.id
                            ? "bg-white/15 text-white"
                            : "text-slate-400 hover:text-white"
                        )}
                      >
                        <d.icon className="w-3.5 h-3.5" />
                        {d.label}
                      </button>
                    ))}
                  </div>

                  {/* Orientation toggle (horizontal default, portrait optional!) */}
                  <button
                    type="button"
                    onClick={() => {
                      setPortrait((p) => !p);
                      if (device === "radio") setDevice("phone");
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors",
                      portrait
                        ? "bg-[#00E5FF]/20 border-[#00E5FF]/50 text-[#5CEEFF]"
                        : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                    )}
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    {portrait ? "Vertical" : "Horizontal (def.)"}
                  </button>

                  {/* Day/Night switch */}
                  <button
                    type="button"
                    onClick={() => setNightMode((n) => !n)}
                    className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 text-[11px] font-bold inline-flex items-center gap-1.5"
                  >
                    {nightMode ? <Moon className="w-3.5 h-3.5 text-[#00E5FF]" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
                    {nightMode ? "Noche" : "Día"}
                  </button>
                </div>
              </div>

              {/* Modular accent & reorder bar */}
              {themeId === "modular" && (
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-400">Acento:</span>
                    {ACCENT_PRESETS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setAccent(c)}
                        className={cn(
                          "w-5 h-5 rounded-full border-2 transition-transform",
                          accent === c ? "border-white scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-slate-400 mr-1">Orden:</span>
                    {modOrder.map((id, i) => (
                      <div key={id} className="inline-flex items-center gap-0.5 rounded-lg bg-black/35 px-1.5 py-0.5 border border-white/10">
                        <button type="button" onClick={() => moveModule(i, -1)} className="text-slate-400 hover:text-white">
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <span className="uppercase font-mono text-[10px] text-white px-0.5">{id}</span>
                        <button type="button" onClick={() => moveModule(i, 1)} className="text-slate-400 hover:text-white">
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Realistic Device Bezel Frame */}
              <div className="rounded-[26px] bg-[#04060A] border-[6px] border-[#1A2232] shadow-[0_28px_70px_rgba(0,0,0,0.72)] overflow-hidden transition-all duration-300">
                <div className={cn("relative overflow-hidden transition-all duration-300", frameClass)}>
                  <RealThemeRenderer
                    themeId={themeId}
                    nightMode={nightMode}
                    accent={accent}
                    portrait={portrait}
                    modOrder={modOrder}
                  />
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                Vista construida con los fondos reales de <strong className="text-slate-300">Kazevel OS</strong>. En tablets y celulares abre en horizontal por defecto y puedes cambiar a modo adaptable (vertical/horizontal) desde Ajustes.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="air"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl glass-surface p-5 sm:p-8 border-[#00E5FF]/30"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* REALISTIC PHONE MOCKUP (Kazevel Air Compose UI) */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-[300px] sm:w-[325px] rounded-[40px] border-[8px] border-[#1A2232] bg-[#050A14] shadow-[0_28px_70px_rgba(0,0,0,0.78)] overflow-hidden flex flex-col min-h-[600px]">
                    {/* Status bar */}
                    <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[10px] font-mono text-slate-400">
                      <span>19:04</span>
                      <div className="w-16 h-3.5 rounded-full bg-black" />
                      <span className="inline-flex items-center gap-1">
                        <Wifi className="w-3 h-3" /> 87%
                      </span>
                    </div>

                    {/* Screen body */}
                    <div className="flex-1 px-4 pb-3 space-y-3 overflow-y-auto">
                      {airTab === "control" && (
                        <>
                          {/* ConnectionHeaderCard */}
                          <div className="rounded-2xl bg-[#0D1626] border border-emerald-400/45 px-3 py-2.5 flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-emerald-400/15 flex items-center justify-center">
                              <BluetoothConnected className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-extrabold text-white">Kazevel Air</div>
                              <div className="text-[10px] text-emerald-400 truncate">Conectado a Kazevel OS</div>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-[#FF2A54]/20 border border-[#FF2A54]/40 text-[#FF6B8A] text-[10px] font-bold">
                              Salir
                            </span>
                          </div>

                          {/* Optional Alarm 2x2 Grid (only shown when enabled!) */}
                          {alarmEnabled && (
                            <div className="rounded-2xl bg-[#0D1626] border border-white/10 p-3">
                              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mb-2">
                                <span>ALARMA DEL VEHÍCULO</span>
                                <span className="text-emerald-400">● LISTO · BLE</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => triggerAlarm("Cerrar")}
                                  className="py-2.5 rounded-xl bg-[#EC4899]/15 border border-[#EC4899]/45 text-white text-[11px] font-bold flex flex-col items-center gap-1"
                                >
                                  <Lock className="w-3.5 h-3.5 text-[#F472B6]" /> Cerrar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => triggerAlarm("Abrir")}
                                  className="py-2.5 rounded-xl bg-emerald-400/15 border border-emerald-400/45 text-white text-[11px] font-bold flex flex-col items-center gap-1"
                                >
                                  <LockOpen className="w-3.5 h-3.5 text-emerald-400" /> Abrir
                                </button>
                                <button
                                  type="button"
                                  onClick={() => triggerAlarm("Maletero")}
                                  className="py-2 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/45 text-white text-[11px] font-bold flex flex-col items-center gap-1"
                                >
                                  <Car className="w-3.5 h-3.5 text-[#5CEEFF]" /> Maletero
                                </button>
                                <button
                                  type="button"
                                  onClick={() => triggerAlarm("Alarma")}
                                  className="py-2 rounded-xl bg-amber-400/15 border border-amber-400/45 text-white text-[11px] font-bold flex flex-col items-center gap-1"
                                >
                                  <Bell className="w-3.5 h-3.5 text-amber-400" /> Alarma
                                </button>
                              </div>
                              {alarmMsg && (
                                <div className="mt-2 text-center text-[10px] font-mono text-emerald-400">
                                  ✓ {alarmMsg}
                                </div>
                              )}
                            </div>
                          )}

                          {/* VolumeDial Card */}
                          <div className="rounded-2xl bg-[#0D1626] border border-[#00E5FF]/25 p-3">
                            <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mb-2">
                              <span>VOLUMEN DEL RADIO</span>
                              <span className="text-[#00E5FF]">Vol+/− activos</span>
                            </div>
                            <div className="flex justify-center my-1">
                              <div
                                className="w-28 h-28 rounded-full flex items-center justify-center"
                                style={{
                                  background: `conic-gradient(${
                                    muted ? "#EC4899" : "#22D3EE"
                                  } ${(muted ? 0 : vol) * 2.5}%, rgba(255,255,255,0.08) 0%)`,
                                }}
                              >
                                <div className="w-[92px] h-[92px] rounded-full bg-[#070D19] flex flex-col items-center justify-center">
                                  <span className="text-2xl font-extrabold text-white tabular-nums">
                                    {muted ? "MUTE" : vol}
                                  </span>
                                  <span className="text-[9px] font-mono text-slate-400">/ 40</span>
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5 mt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setMuted(false);
                                  setVol((v) => Math.max(0, v - 2));
                                }}
                                className="py-2 rounded-xl bg-white/5 border border-white/10 text-white flex justify-center"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setMuted((m) => !m)}
                                className={cn(
                                  "py-2 rounded-xl border text-[10px] font-bold flex items-center justify-center gap-1",
                                  muted
                                    ? "bg-[#EC4899]/20 border-[#EC4899] text-[#F472B6]"
                                    : "bg-white/5 border-white/10 text-white"
                                )}
                              >
                                {muted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                                {muted ? "ON" : "MUTE"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setMuted(false);
                                  setVol((v) => Math.min(40, v + 2));
                                }}
                                className="py-2 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/50 text-[#00E5FF] flex justify-center"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Media Player Card */}
                          <div className="rounded-2xl bg-[#0D1626] border border-white/10 p-3 space-y-2.5">
                            <div className="flex items-center justify-between text-[9px] font-mono">
                              <span className="text-slate-400">REPRODUCTOR</span>
                              <span className="text-emerald-400 uppercase">● {source}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00E5FF]/30 to-[#FF2A54]/30 flex items-center justify-center">
                                <Music2 className="w-4 h-4 text-[#00E5FF]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-white truncate">Amanecer Nocturno</div>
                                <div className="text-[10px] text-slate-400 truncate">Banda Urbana</div>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                              <div className="py-2 rounded-xl bg-white/5 flex justify-center text-white">
                                <SkipBack className="w-4 h-4" />
                              </div>
                              <button
                                type="button"
                                onClick={() => setPlaying((p) => !p)}
                                className="py-2 rounded-xl bg-gradient-to-r from-[#00E5FF] via-sky-500 to-[#EC4899] flex justify-center text-[#050B14]"
                              >
                                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                              </button>
                              <div className="py-2 rounded-xl bg-white/5 flex justify-center text-white">
                                <SkipForward className="w-4 h-4" />
                              </div>
                            </div>
                            <div className="grid grid-cols-4 gap-1">
                              {(["bt", "local", "radio", "app"] as const).map((s) => (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setSource(s)}
                                  className={cn(
                                    "py-1.5 rounded-lg text-[9px] font-bold uppercase border",
                                    source === s
                                      ? "bg-[#00E5FF]/20 border-[#00E5FF] text-[#5CEEFF]"
                                      : "bg-white/5 border-white/10 text-slate-400"
                                  )}
                                >
                                  {s}
                                </button>
                              ))}
                            </div>
                            <div className="py-1.5 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-center text-[10px] font-bold text-[#5CEEFF] inline-flex w-full justify-center items-center gap-1">
                              <ArrowLeftRight className="w-3 h-3" /> Alternar A/B
                            </div>
                          </div>

                          {/* Telemetry & Parking Card */}
                          <div className="rounded-2xl bg-[#0D1626] border border-white/10 p-3">
                            <div className="text-[9px] font-mono text-slate-400 mb-2">TELEMETRÍA DEL VEHÍCULO</div>
                            <div className="grid grid-cols-3 gap-1.5 text-center">
                              <div className="rounded-xl bg-[#060B15] p-2">
                                <div className="text-[11px] font-bold text-white">184,530</div>
                                <div className="text-[8px] text-slate-500">km</div>
                              </div>
                              <div className="rounded-xl bg-[#060B15] p-2">
                                <div className="text-[11px] font-bold text-emerald-400">34.2 L</div>
                                <div className="text-[8px] text-slate-500">Tanque</div>
                              </div>
                              <div className="rounded-xl bg-[#060B15] p-2">
                                <div className="text-[11px] font-bold text-[#F472B6]">291 km</div>
                                <div className="text-[8px] text-slate-500">Autonomía</div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {airTab === "apps" && (
                        <div className="space-y-3 pt-1">
                          <div className="text-xs font-extrabold text-white">Apps del Radio</div>
                          <div className="grid grid-cols-2 gap-2">
                            {["Waze", "Google Maps", "Spotify", "Radio FM", "YouTube", "Teléfono", "Ecualizador", "Inicio"].map((a) => (
                              <div key={a} className="rounded-2xl bg-[#0D1626] border border-white/10 p-3.5 text-center text-xs font-bold text-slate-200">
                                {a}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {airTab === "conn" && (
                        <div className="space-y-3 pt-1">
                          <div className="text-xs font-extrabold text-white">Conexión y Ajustes</div>
                          <div className="rounded-2xl bg-[#0D1626] border border-white/10 p-3 text-xs space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-300">Auto-reconexión</span>
                              <span className="text-emerald-400 font-bold">ON</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Alarma Bluetooth</span>
                              <span className={alarmEnabled ? "text-emerald-400 font-bold" : "text-slate-500 font-bold"}>
                                {alarmEnabled ? "ON" : "OFF"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Buscar mi celular</span>
                              <span className="text-emerald-400 font-bold">ON</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Estacionamiento auto</span>
                              <span className="text-emerald-400 font-bold">ON</span>
                            </div>
                          </div>
                          <div className="rounded-2xl bg-[#0D1626] border border-emerald-400/35 p-3 text-[10px] font-mono text-emerald-400">
                            ✓ Edición segura compatible con Google Play Protect
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Navigation Bar (exact match to MainActivity.kt) */}
                    <div className="grid grid-cols-3 border-t border-white/10 bg-[#0A1120] py-2.5 text-[10px] font-bold">
                      {(
                        [
                          { id: "control", label: "Control" },
                          { id: "apps", label: "Apps" },
                          { id: "conn", label: "Conexión" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setAirTab(t.id)}
                          className={cn(
                            "py-1 transition-colors",
                            airTab === t.id ? "text-[#00E5FF]" : "text-slate-500 hover:text-slate-300"
                          )}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right-side interactive guide */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#5CEEFF]">
                      Réplica fiel de Kazevel Air v1.0.1
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                      Control inalámbrico real desde tu bolsillo
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      Interactúa con el teléfono: cambia entre <strong className="text-white">Control / Apps / Conexión</strong>,
                      sube o baja el volumen, cambia la fuente de audio o prueba el módulo opcional de alarma.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setAlarmEnabled((v) => !v);
                      setAlarmMsg("");
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-5 py-4 rounded-2xl border transition-all",
                      alarmEnabled
                        ? "bg-emerald-500/15 border-emerald-400/60"
                        : "bg-white/5 border-white/15"
                    )}
                  >
                    <span className="inline-flex items-center gap-3 text-sm font-bold text-white">
                      <ShieldAlert className={cn("w-5 h-5", alarmEnabled ? "text-emerald-400" : "text-slate-400")} />
                      Activar demostración de alarma opcional
                    </span>
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-mono font-bold",
                        alarmEnabled ? "bg-emerald-400 text-[#041610]" : "bg-white/10 text-slate-300"
                      )}
                    >
                      {alarmEnabled ? "ON" : "OFF (def.)"}
                    </span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { title: "Play Protect Seguro", desc: "Compilación release firmada sin lectura de SMS, notificaciones ni llamadas." },
                      { title: "Widgets de Inicio", desc: "MyCarWidget (odómetro, tanque, parking) y AlarmCompactWidget opcional." },
                      { title: "Estacionamiento GPS", desc: "Guarda dónde estacionaste al desconectar Bluetooth y te guía con Maps." },
                      { title: "Respaldo y Odómetro", desc: "Edita kilometraje/combustible y guarda respaldo directo en tu teléfono." },
                    ].map((it) => (
                      <div key={it.title} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                        <div className="font-bold text-white">{it.title}</div>
                        <div className="text-slate-400 mt-1 leading-relaxed">{it.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ============================================================================
 * REAL THEME RENDERERS (matching actual Kazevel OS *Home.java layouts & WebPs)
 * ============================================================================ */
function RealThemeRenderer({
  themeId,
  nightMode,
  accent,
  portrait,
  modOrder,
}: {
  themeId: ThemeId;
  nightMode: boolean;
  accent: string;
  portrait: boolean;
  modOrder: string[];
}) {
  if (themeId === "classic") {
    return (
      <div className="absolute inset-0">
        <Image
          src={nightMode ? "/themes/fondo_corsa_noche.webp" : "/themes/fondo_corsa_dia.webp"}
          alt="Kazevel OS Clásico"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/25" />
        {/* Real Liquid Glass Top Bar */}
        <TopBarPill dark={nightMode} accent="#FF2A54" />
        {/* Center Corsa sprite */}
        <div className="absolute left-1/2 bottom-[14%] -translate-x-1/2 w-[48%] h-[50%] pointer-events-none">
          <Image src="/themes/corsa_on.webp" alt="Vehículo" fill className="object-contain drop-shadow-[0_14px_26px_rgba(255,42,84,0.45)]" />
        </div>
        {/* Top-left Waze MiniMap */}
        <div className="absolute top-[13%] left-[3%] w-[26%] h-[42%] rounded-2xl border border-[#38BDF8]/55 bg-[#08121E]/85 backdrop-blur-md p-2.5 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#38BDF8]">
            <Navigation className="w-3 h-3" /> Waze
          </div>
          <div className="flex-1 my-1.5 rounded-xl bg-[linear-gradient(135deg,#0B1A2A,#10253A)] relative overflow-hidden">
            <div className="absolute left-1/3 bottom-0 w-1.5 h-3/4 bg-[#00E5FF] rotate-12 rounded-full shadow-[0_0_12px_#00E5FF]" />
          </div>
          <div className="text-[9px] font-mono text-slate-300">800 m · Av. Amazonas</div>
        </div>
        {/* Top-right Clock + Weather */}
        <div className={cn("absolute top-[13%] right-[3%] w-[40%] rounded-2xl backdrop-blur-md border p-3 flex items-center justify-between", nightMode ? "bg-[#111827]/70 border-white/20 text-white" : "bg-white/75 border-slate-300 text-slate-900")}>
          <div>
            <div className="text-xl sm:text-3xl font-extrabold leading-none tabular-nums">19:04</div>
            <div className="text-[8px] sm:text-[10px] opacity-75 mt-1">DOM 29 DIC · LATACUNGA</div>
          </div>
          <div className="text-right">
            <div className="text-sm sm:text-base font-bold">15°C</div>
            <div className="text-[8px] sm:text-[10px] opacity-75">Nublado</div>
          </div>
        </div>
        {/* Right colorful 5-icon dock */}
        <div className="absolute top-[40%] right-[3%] w-[40%] rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 p-1.5 grid grid-cols-5 gap-1">
          {[
            { bg: "#2ECC71", icon: Phone },
            { bg: "#FFB020", icon: SlidersHorizontal },
            { bg: "#FF6B2C", icon: Radio },
            { bg: "#FF4D8D", icon: Music2 },
            { bg: "#3AA7FF", icon: Bluetooth },
          ].map((d, i) => (
            <div key={i} className="aspect-square rounded-xl flex items-center justify-center text-white" style={{ background: d.bg }}>
              <d.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          ))}
        </div>
        {/* Bottom-left media player */}
        <div className="absolute bottom-[4%] left-[3%] w-[47%] rounded-2xl bg-[#0D1321]/82 backdrop-blur-md border border-white/20 p-2.5 flex items-center justify-between gap-2 text-white">
          <div className="min-w-0">
            <div className="text-[10px] sm:text-xs font-bold truncate">Amanecer Nocturno</div>
            <div className="text-[8px] sm:text-[9px] text-slate-400 truncate">Banda Urbana · 01:45</div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <SkipBack className="w-3 h-3" />
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF2A54] to-[#00E5FF] flex items-center justify-center">
              <Pause className="w-3 h-3" />
            </div>
            <SkipForward className="w-3 h-3" />
          </div>
        </div>
        {/* Bottom-right speedometer + fuel/ODO/TRIP */}
        <div className="absolute bottom-[4%] right-[3%] w-[26%] rounded-2xl bg-[#090E1A]/85 backdrop-blur-md border border-[#FF2A54]/60 p-2 text-center text-white">
          <div className="text-lg sm:text-2xl font-extrabold text-[#FF6B8A] tabular-nums leading-none">86</div>
          <div className="text-[7px] sm:text-[9px] font-mono text-slate-400">km/h · 34.2 L</div>
          <div className="text-[7px] sm:text-[8px] font-mono text-amber-400 mt-0.5">ODO 184,530 km</div>
        </div>
      </div>
    );
  }

  if (themeId === "luxury") {
    return (
      <div className="absolute inset-0 bg-[#EEF2F6]">
        <Image src="/themes/bg_luxury.webp" alt="Luxury OEM" fill className="object-cover opacity-50" />
        <TopBarPill dark={false} accent="#0284C7" />
        <div className="absolute inset-3 top-12 flex gap-2.5 text-[#0F172A]">
          <div className="w-[10%] rounded-2xl bg-white/80 border border-[#D5DEE8] flex flex-col items-center justify-around py-3">
            {[Phone, Radio, Music2, Navigation, Settings].map((I, i) => (
              <I key={i} className="w-4 h-4 text-[#0284C7]" />
            ))}
          </div>
          <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-2.5">
            <div className="col-span-2 row-span-1 rounded-2xl bg-white/85 border border-[#D5DEE8] p-3 flex items-center justify-between">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold">19:04</div>
                <div className="text-[10px] text-[#64748B]">Luxury OEM · Modo Día</div>
              </div>
              <div className="relative w-28 h-16">
                <Image src="/themes/corsa_on.webp" alt="Auto" fill className="object-contain" />
              </div>
            </div>
            <div className="rounded-2xl bg-white/85 border border-[#D5DEE8] p-3 flex flex-col justify-between">
              <div className="text-[10px] font-bold text-[#0284C7]">ESTADO</div>
              <div className="text-lg font-extrabold">34.2 L</div>
              <div className="text-[9px] text-[#16A34A]">● Listo para rodar</div>
            </div>
            <div className="rounded-2xl bg-white/85 border border-[#D5DEE8] p-3 flex flex-col justify-between">
              <div className="text-[10px] font-bold text-[#64748B]">NAVEGACIÓN</div>
              <div className="text-xs font-bold">Quito · 84 km</div>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/85 border border-[#D5DEE8] p-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold">Amanecer Nocturno</div>
                <div className="text-[10px] text-[#64748B]">Audio Bluetooth</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#0284C7] text-white flex items-center justify-center">
                <Pause className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "split") {
    return (
      <div className="absolute inset-0 bg-[#0B111A]">
        <Image src="/themes/bg_split.webp" alt="Split-Drive Pro" fill className="object-cover opacity-80" />
        <TopBarPill dark accent="#38BDF8" />
        <div className="absolute inset-3 top-12 flex gap-2.5">
          {/* 70% Map Left */}
          <div className="w-[68%] rounded-2xl bg-[#0D1626]/85 border border-[#1E293B] p-3 flex flex-col justify-between relative overflow-hidden">
            <div className="text-[11px] font-bold text-[#38BDF8] inline-flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5" /> Split-Drive Pro · Mapa 70%
            </div>
            <div className="absolute left-1/4 top-1/4 right-1/4 bottom-0 border-l-4 border-t-4 border-[#38BDF8]/80 rounded-tl-3xl" />
            <div className="relative z-10 text-[10px] font-mono text-slate-300 bg-black/50 self-start px-2.5 py-1 rounded-lg">
              Gira derecha en 450 m · ETA 22 min
            </div>
          </div>
          {/* 30% Column Right */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="rounded-2xl bg-[#101826]/90 border border-[#1E293B] p-2.5 text-white">
              <div className="text-xl font-extrabold text-[#38BDF8] tabular-nums">74 km/h</div>
              <div className="text-[9px] text-slate-400">ODO 184,530 km · 34 L</div>
            </div>
            <div className="flex-1 rounded-2xl bg-[#101826]/90 border border-[#1E293B] p-2.5 flex flex-col justify-between text-white">
              <div className="text-[10px] font-bold truncate">Amanecer Nocturno</div>
              <div className="flex justify-center gap-3 text-[#38BDF8]">
                <SkipBack className="w-3.5 h-3.5" />
                <Pause className="w-3.5 h-3.5" />
                <SkipForward className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "jdm") {
    return (
      <div className="absolute inset-0 bg-[#05070B]">
        <Image src="/themes/bg_jdm.webp" alt="JDM Midnight Street" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <TopBarPill dark accent="#FF2A54" />
        {/* 3 Defi-style analog gauges */}
        <div className="absolute inset-4 top-14 flex flex-col justify-between">
          <div className="grid grid-cols-3 gap-3 my-auto">
            {[
              { label: "SPEED", val: "112", unit: "km/h", col: "#FF2A54", pct: 62 },
              { label: "FUEL", val: "34.2", unit: "L", col: "#F59E0B", pct: 74 },
              { label: "ECO", val: "9.4", unit: "km/L", col: "#00E5FF", pct: 68 },
            ].map((g) => (
              <div key={g.label} className="aspect-square max-h-[175px] mx-auto w-full rounded-full bg-[#06090F]/90 border-2 border-white/25 flex flex-col items-center justify-center relative shadow-[0_0_24px_rgba(0,0,0,0.7)]">
                <div
                  className="absolute inset-1.5 rounded-full"
                  style={{
                    background: `conic-gradient(${g.col} ${g.pct}%, rgba(255,255,255,0.08) 0%)`,
                    mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 0)",
                    WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 0)",
                  }}
                />
                <span className="text-[9px] font-mono text-slate-400">{g.label}</span>
                <span className="text-lg sm:text-2xl font-extrabold text-white tabular-nums">{g.val}</span>
                <span className="text-[9px] font-mono" style={{ color: g.col }}>{g.unit}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-black/65 border border-[#FF2A54]/40 px-4 py-1.5 flex justify-between text-[10px] font-mono text-slate-200">
            <span>19:04 · JDM MIDNIGHT</span>
            <span>ODO 184,530 km</span>
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "retro") {
    return (
      <div className="absolute inset-0 bg-[#14061E]">
        <Image src="/themes/bg_retro.webp" alt="Retro 80s Synthwave" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14061E]/85 via-transparent to-black/35" />
        <TopBarPill dark accent="#EC4899" />
        <div className="absolute inset-4 top-14 flex flex-col justify-between text-white">
          <div className="flex justify-between items-center">
            <div className="rounded-xl bg-black/65 border border-[#EC4899]/60 px-4 py-2 font-mono">
              <div className="text-2xl sm:text-4xl font-black tracking-widest text-[#FF6EC7]">19:04</div>
              <div className="text-[9px] text-[#00E5FF]">SYNTHWAVE 80S</div>
            </div>
            <div className="rounded-xl bg-black/65 border border-[#00E5FF]/60 px-4 py-2 font-mono text-right">
              <div className="text-2xl font-black text-[#00E5FF]">88</div>
              <div className="text-[9px] text-slate-300">KM/H</div>
            </div>
          </div>
          {/* Spectrum bars */}
          <div className="rounded-2xl bg-black/70 border border-[#EC4899]/50 p-3 flex items-end gap-1.5 h-16">
            {[35, 68, 90, 52, 76, 95, 60, 40, 82, 70, 48, 88, 62, 42, 78, 55].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${h}%`,
                  background: i % 2 === 0 ? "#EC4899" : "#00E5FF",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "cyber") {
    return (
      <div className="absolute inset-0 bg-[#040914]">
        <Image src="/themes/bg_cyber.webp" alt="Cyber Motorsport HUD" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <TopBarPill dark accent="#00E5FF" />
        <div className="absolute inset-4 top-14 flex flex-col justify-between text-white">
          {/* Top LED speed bar */}
          <div className="flex gap-1 h-2.5">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ background: i < 11 ? (i < 7 ? "#00E5FF" : "#FF2A54") : "rgba(255,255,255,0.12)" }} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2.5 items-center">
            <div className="rounded-xl bg-[#041222]/85 border border-[#00E5FF]/50 p-2.5 font-mono text-[10px]">
              <div className="text-[#00E5FF]">GPS</div>
              <div className="text-sm font-bold">-0.933°</div>
            </div>
            <div className="rounded-2xl bg-[#041222]/90 border-2 border-[#00E5FF] p-3 text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#00E5FF] tabular-nums">92</div>
              <div className="text-[9px] font-mono text-slate-300">KM/H HUD</div>
            </div>
            <div className="rounded-xl bg-[#041222]/85 border border-[#A855F7]/50 p-2.5 font-mono text-[10px] text-right">
              <div className="text-[#C084FC]">TANQUE</div>
              <div className="text-sm font-bold">34.2 L</div>
            </div>
          </div>
          <div className="text-center text-[10px] font-mono text-[#00E5FF]">
            CYBER-MOTORSPORT HUD · ODO 184,530 KM
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "bento") {
    return (
      <div className="absolute inset-0 bg-black">
        <Image src="/themes/bg_bento.webp" alt="Bento AMOLED" fill className="object-cover opacity-70" />
        <TopBarPill dark accent="#10B981" />
        <div className="absolute inset-3.5 top-12 grid grid-cols-4 grid-rows-2 gap-2.5 text-white">
          <div className="col-span-2 row-span-1 rounded-2xl bg-[#070B0F] border border-emerald-400/55 p-3 flex justify-between items-center">
            <div>
              <div className="text-2xl font-extrabold">19:04</div>
              <div className="text-[10px] text-emerald-400">AMOLED Pure Black</div>
            </div>
            <div className="text-xl font-black text-[#38BDF8]">84 km/h</div>
          </div>
          <div className="col-span-2 row-span-2 rounded-2xl bg-[#070B0F] border border-[#38BDF8]/55 p-3 flex flex-col justify-between">
            <div className="text-[11px] font-bold text-[#38BDF8] inline-flex items-center gap-1">
              <Navigation className="w-3.5 h-3.5" /> Navegación
            </div>
            <div className="text-xs text-slate-300">Ruta activa · 18 km</div>
          </div>
          <div className="rounded-2xl bg-[#070B0F] border border-emerald-400/40 p-2.5">
            <div className="text-[9px] text-slate-400">ODO</div>
            <div className="text-sm font-bold">184,530</div>
          </div>
          <div className="rounded-2xl bg-[#070B0F] border border-emerald-400/40 p-2.5">
            <div className="text-[9px] text-slate-400">TANQUE</div>
            <div className="text-sm font-bold text-emerald-400">34.2 L</div>
          </div>
        </div>
      </div>
    );
  }

  if (themeId === "overland") {
    return (
      <div className="absolute inset-0 bg-[#0A0C0B]">
        <Image src="/themes/bg_overland.webp" alt="Overland Tactical 4x4" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <TopBarPill dark accent="#F97316" />
        <div className="absolute inset-4 top-14 grid grid-cols-3 gap-2.5 text-white font-mono">
          <div className="rounded-2xl bg-black/75 border border-orange-500/60 p-3 flex flex-col justify-between">
            <Compass className="w-5 h-5 text-orange-400" />
            <div>
              <div className="text-xl font-black text-orange-400">NW 315°</div>
              <div className="text-[9px] text-slate-300">BRÚJULA 4X4</div>
            </div>
          </div>
          <div className="rounded-2xl bg-black/75 border border-orange-500/60 p-3 flex flex-col justify-between text-center">
            <div className="text-[9px] text-slate-400">ALTITUD</div>
            <div className="text-2xl font-black text-white">2,775 m</div>
            <div className="text-[9px] text-orange-400">COTOPAXI</div>
          </div>
          <div className="rounded-2xl bg-black/75 border border-orange-500/60 p-3 flex flex-col justify-between text-right">
            <div className="text-[9px] text-slate-400">COMBUSTIBLE</div>
            <div className="text-xl font-black text-amber-400">34.2 L</div>
            <div className="text-[9px] text-slate-300">ODO 184,530</div>
          </div>
        </div>
      </div>
    );
  }

  // Modular Adaptive Glass (supports BOTH horizontal 4x2 AND vertical 2x4!)
  const isLight = !nightMode;
  const modCards: Record<string, React.ReactNode> = {
    map: (
      <div className="h-full flex flex-col justify-between">
        <div className="text-[10px] font-bold flex items-center gap-1" style={{ color: accent }}>
          <Navigation className="w-3.5 h-3.5" /> Waze
        </div>
        <div className="text-[11px] font-semibold truncate">Ruta activa · 12 min</div>
      </div>
    ),
    clock: (
      <div className="h-full flex flex-col justify-center">
        <div className="text-xl sm:text-2xl font-extrabold leading-none">19:04</div>
        <div className="text-[9px] opacity-70 mt-1">15°C · Nublado</div>
      </div>
    ),
    media: (
      <div className="h-full flex flex-col justify-between">
        <div className="text-[10px] font-bold truncate">Amanecer Nocturno</div>
        <div className="flex items-center gap-2" style={{ color: accent }}>
          <SkipBack className="w-3 h-3" />
          <Pause className="w-3.5 h-3.5" />
          <SkipForward className="w-3 h-3" />
        </div>
      </div>
    ),
    speed: (
      <div className="h-full flex flex-col justify-center">
        <div className="text-xl sm:text-2xl font-black tabular-nums leading-none" style={{ color: accent }}>
          86 <span className="text-[10px] opacity-70">km/h</span>
        </div>
        <div className="text-[9px] opacity-70 mt-1">34.2 L · 184,530 km</div>
      </div>
    ),
  };

  return (
    <div
      className="absolute inset-0 transition-colors duration-300"
      style={{
        background: isLight
          ? "linear-gradient(135deg,#F4F7FB,#E8EEF5,#DDE7F2)"
          : "linear-gradient(135deg,#05080F,#000000,#090D16)",
        color: isLight ? "#0F172A" : "#F8FAFC",
      }}
    >
      <TopBarPill dark={!isLight} accent={accent} />
      <div
        className={cn(
          "absolute inset-3.5 top-12 grid gap-2.5",
          portrait ? "grid-cols-2 grid-rows-4" : "grid-cols-2 grid-rows-2"
        )}
      >
        {modOrder.map((id) => (
          <div
            key={id}
            className="rounded-2xl p-3 border backdrop-blur-md"
            style={{
              background: isLight ? "rgba(255,255,255,0.82)" : "rgba(16,22,36,0.86)",
              borderColor: `${accent}66`,
            }}
          >
            {modCards[id]}
          </div>
        ))}
      </div>
    </div>
  );
}

function TopBarPill({ dark, accent }: { dark: boolean; accent: string }) {
  return (
    <div
      className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full border backdrop-blur-xl flex items-center gap-3 text-[9px] sm:text-[10px] font-mono"
      style={{
        background: dark ? "rgba(7,11,20,0.72)" : "rgba(255,255,255,0.82)",
        borderColor: dark ? "rgba(255,255,255,0.2)" : "rgba(15,23,42,0.14)",
        color: dark ? "#F8FAFC" : "#0F172A",
      }}
    >
      <span className="px-1.5 py-0.5 rounded-full bg-white text-black font-bold text-[8px]">⌂</span>
      <span>⊞</span>
      <span>↩</span>
      <span className="font-bold">19:04</span>
      <span style={{ color: accent }}>BT</span>
      <span className="text-emerald-400">GPS</span>
    </div>
  );
}
