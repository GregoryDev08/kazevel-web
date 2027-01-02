"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ChevronDown, Download, ArrowRight } from "lucide-react";
import { AIR_FEATURES, FAQ_ITEMS, OS_FEATURES } from "@/data/catalog";

export function FeatureShowcase() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Multi-Device & In-Car Gallery */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Radio · Tablet · Celular
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white">
              Listo para <span className="text-sky-400">cualquier pantalla.</span>
            </h2>
            <p className="mt-3 text-slate-400">
              Pensado para radios Android panorámicos, tablets y celulares montados en el tablero,
              con adaptación fluida tanto de día como de noche.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
              <Image
                src="/images/in_car_night.webp"
                alt="Kazevel OS en modo nocturno de alto contraste"
                width={1280}
                height={720}
                loading="lazy"
                className="w-full h-auto block"
              />
              <div className="p-5">
                <h3 className="font-bold text-white text-base">
                  Experiencia nocturna y diurna real
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Cada tema cambia suavemente entre modo oscuro y claro con controles amplios y
                  legibles para conducir con seguridad.
                </p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
              <Image
                src="/images/multi_device_showcase.webp"
                alt="Kazevel OS y Kazevel Air en radio automotriz, tablet y celular"
                width={1400}
                height={820}
                loading="lazy"
                className="w-full h-auto block"
              />
              <div className="p-5">
                <h3 className="font-bold text-white text-base">
                  Compatible con tu ecosistema diario
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Disfruta la misma experiencia clara en radios de 9 o 10 pulgadas, tablets y
                  teléfonos Android recientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Feature Grids */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 border-t-2 border-t-sky-400">
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-white">Kazevel OS</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mt-1">
                Todo en la pantalla del vehículo
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OS_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4"
                >
                  {f.badge && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                      {f.badge}
                    </span>
                  )}
                  <h4 className="mt-1 font-bold text-white text-sm">{f.title}</h4>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 border-t-2 border-t-emerald-400">
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-white">Kazevel Air</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mt-1">
                Compañero inteligente en tu celular
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AIR_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4"
                >
                  <h4 className="font-bold text-white text-sm">{f.title}</h4>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Preguntas frecuentes
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-800 bg-slate-950/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-sky-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 text-center border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/40">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Renueva la experiencia de tu cabina.
          </h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">
            Descarga <strong className="text-white">Kazevel OS</strong> y{" "}
            <strong className="text-white">Kazevel Air</strong> gratis o consulta nuestras opciones
            avanzadas para tu vehículo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> Sin suscripción obligatoria
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> Actualizaciones continuas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> GreSoft Automotive
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/descargas"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 transition"
            >
              <Download className="w-5 h-5" />
              Ir a descargas
            </Link>
            <Link
              href="/planes"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white border border-slate-700 bg-slate-900 hover:bg-slate-800 transition"
            >
              Ver planes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
