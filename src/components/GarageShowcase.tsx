"use client";

import { useState } from "react";
import { Car } from "lucide-react";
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
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400 mb-3">
          <Car className="w-4 h-4" />
          Personalización de Vehículo
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          Garaje <span className="text-sky-400">Ecuador</span>
        </h2>
        <p className="mt-3 text-slate-400 text-sm sm:text-base">
          Elige tu vehículo, ajusta el color y calibra la escala de tu velocímetro en kilómetros o
          millas por hora para una experiencia a tu medida.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
              cat === c
                ? "bg-sky-400 text-slate-950 border-sky-400"
                : "bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800"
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
            className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 flex flex-col justify-between hover:border-sky-400/50 transition"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-medium text-slate-400">{car.category}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                Incluido
              </span>
            </div>

            <div className="aspect-[16/10] rounded-xl bg-slate-900 flex items-center justify-center overflow-hidden mb-2.5">
              <img
                src={car.image}
                alt={`${car.brand} ${car.name}`}
                loading="lazy"
                className="w-full h-full object-contain p-1.5"
              />
            </div>

            <div>
              <div className="text-[11px] text-slate-400">{car.brand}</div>
              <div className="text-sm font-bold text-white truncate">{car.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
