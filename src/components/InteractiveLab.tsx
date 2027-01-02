"use client";

import { useState } from "react";
import { Sun, Moon, Gauge } from "lucide-react";
import { THEMES_CATALOG, THEME_CATEGORIES } from "@/data/catalog";

export function InteractiveLab() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [lightMode, setLightMode] = useState<boolean>(false);
  const [activeId, setActiveId] = useState<string>(THEMES_CATALOG[0].id);

  const filtered =
    selectedCategory === "Todos"
      ? THEMES_CATALOG
      : THEMES_CATALOG.filter((t) => t.category === selectedCategory);

  const current =
    THEMES_CATALOG.find((t) => t.id === activeId) ?? THEMES_CATALOG[0];

  return (
    <section id="temas" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Catálogo Visual
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              17 temas independientes para cada estilo
            </h2>
            <p className="mt-3 max-w-2xl text-slate-400">
              Cada diseño integra modo oscuro y modo claro calibrados, barra superior flotante translúcida,
              mapa nativo en vivo y navegación unificada.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/90 p-1">
            <button
              type="button"
              onClick={() => setLightMode(false)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                !lightMode
                  ? "bg-sky-500 text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Moon className="h-4 w-4" />
              Oscuro
            </button>
            <button
              type="button"
              onClick={() => setLightMode(true)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                lightMode
                  ? "bg-white text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Sun className="h-4 w-4" />
              Claro
            </button>
          </div>
        </div>

        {/* Vista destacada del tema seleccionado */}
        <div className="mb-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src={lightMode ? current.lightImage : current.darkImage}
              alt={`${current.name} en modo ${lightMode ? "claro" : "oscuro"}`}
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-slate-950"
                    style={{ backgroundColor: current.accent }}
                  >
                    {current.category}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {lightMode ? "Modo Claro" : "Modo Oscuro"}
                  </span>
                  {current.hasRacing && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300">
                      <Gauge className="h-3.5 w-3.5" />
                      Modo Racing
                    </span>
                  )}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {current.name}
                </h3>
                <p className="mt-1 max-w-2xl text-sm sm:text-base text-slate-300">
                  {current.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros por categoría */}
        <div className="mb-6 flex flex-wrap gap-2">
          {THEME_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                selectedCategory === cat
                  ? "bg-sky-500/20 text-sky-300 border border-sky-400/50"
                  : "bg-slate-900/70 text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Galería responsiva */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group overflow-hidden rounded-2xl border text-left transition ${
                  selected
                    ? "border-sky-400 bg-slate-900/90 ring-1 ring-sky-400/40"
                    : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={lightMode ? item.lightImage : item.darkImage}
                    alt={`${item.name} - vista ${lightMode ? "clara" : "oscura"}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur">
                    {item.shortTag}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-white">
                      {item.name}
                    </h4>
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
