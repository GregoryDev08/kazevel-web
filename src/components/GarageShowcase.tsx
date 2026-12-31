"use client";

import { useState } from "react";
import { Crown, Car, Sparkles } from "lucide-react";
import { ECUADOR_GARAGE, type GarageCar } from "@/data/catalog";

const CATEGORIES: Array<"Todos" | GarageCar["category"]> = [
  "Todos",
  "Sedán",
  "Hatch",
  "SUV",
  "4×4",
  "Tuning",
];

export function GarageShowcase() {
  const [cat, setCat] = useState<"Todos" | GarageCar["category"]>("Todos");
  const visible =
    cat === "Todos"
      ? ECUADOR_GARAGE
      : ECUADOR_GARAGE.filter((c) => c.category === cat);

  return (
    <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Sound Stage Pro 1:1 & Control Center v3 Preview Strip */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF] mb-3">
            <Sparkles className="w-4 h-4" />
            Nuevo en Kazevel OS v11
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Sound Stage Pro <span className="text-[#FF2A54]">1:1</span> &amp; Centro de Control v3
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Chasis 3D reales en Open Show y SPL Carbon, perilla cromada moleteada, matriz LED VU y
            carrusel visual de temas sin muros de texto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { src: "/brand/preview_sound_stage_open.webp", title: "Sound Stage Pro · Open Show", badge: "PRO" },
            { src: "/brand/preview_sound_stage_carbon.webp", title: "Sound Stage Pro · SPL Carbon", badge: "PRO" },
            { src: "/brand/preview_control_center.webp", title: "Centro de Control v3 · Carrusel", badge: "FREE + PRO" },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl overflow-hidden glass-surface border border-white/10 hover:border-[#00E5FF]/50 transition-colors"
            >
              <div className="relative aspect-[1024/600] bg-[#060A14]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-[#1A1200]">
                  {item.badge}
                </span>
              </div>
              <div className="px-4 py-3 text-sm font-bold text-white">{item.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Garaje Ecuador */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
          <Car className="w-4 h-4" />
          Catálogo Cloud · ~35 KB por auto
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          Garaje <span className="text-[#00E5FF]">Ecuador</span>
        </h2>
        <p className="mt-3 text-slate-400 text-sm sm:text-base">
          El APK base pesa solo ~4–5 MB con el <strong>Kazevel Concept</strong> neutro. Todos los
          modelos, 8 colores de pintura real y luces dinámicas son <strong>GRATIS</strong>; solo las
          variantes automáticas por fecha requieren Kazevel Pro.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors border ${
              cat === c
                ? "bg-[#00E5FF] text-[#04101A] border-[#00E5FF]"
                : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {visible.map((car) => (
          <div
            key={car.id}
            className={`rounded-2xl glass-surface p-3.5 flex flex-col justify-between border ${
              car.tier === "pro" ? "border-amber-400/35" : "border-emerald-400/25"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono text-slate-400">{car.category}</span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  car.tier === "pro"
                    ? "bg-amber-400 text-[#1A1200]"
                    : "bg-emerald-400 text-[#04101A]"
                }`}
              >
                {car.tier === "pro" && <Crown className="w-2.5 h-2.5" />}
                {car.tier === "pro" ? "PRO" : "GRATIS"}
              </span>
            </div>

            <div className="aspect-[16/10] rounded-xl bg-[#070D19] flex items-center justify-center overflow-hidden mb-2.5">
              {car.ready && car.image ? (
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-contain p-1.5"
                />
              ) : (
                <div className="text-center">
                  <Car className="w-7 h-7 text-slate-600 mx-auto" />
                  <span className="text-[9px] font-mono text-slate-500 block mt-1">
                    PRÓXIMAMENTE
                  </span>
                </div>
              )}
            </div>

            <div>
              <div className="text-xs font-bold text-white truncate">{car.name}</div>
              {car.hasSeasonalPack && (
                <div className="text-[10px] text-amber-300 mt-0.5">
                  + Pack temporadas (PRO)
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
