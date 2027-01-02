"use client";

import Image from "next/image";
import { Radio, Smartphone, ShieldCheck, Navigation } from "lucide-react";

export function SplitMergeShowcase() {
  return (
    <section id="ecosistema" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Integración Total
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white">
            Unidos en tu viaje diario
          </h2>
          <p className="mt-3 text-slate-400">
            Todo lo que ocurre en tu teléfono y en tu vehículo se sincroniza en una interfaz clara,
            rápida y pensada para la conducción.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950/90 p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300 mb-4">
                <Radio className="w-3.5 h-3.5" />
                En el vehículo · Kazevel OS
              </div>
              <h3 className="text-2xl font-bold text-white">
                Control total en tu tablero
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Cambia entre 17 diseños con modo oscuro y claro reales, navega con guía por
                carriles, reproduce todos tus videos desde memoria interna o USB y mide tu
                rendimiento con el modo Racing.
              </p>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden border border-slate-800">
              <Image
                src="/images/in_car_day.webp"
                alt="Kazevel OS en modo claro diurno"
                width={1280}
                height={720}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950/90 p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 mb-4">
                <Smartphone className="w-3.5 h-3.5" />
                En tu celular · Kazevel Air
              </div>
              <h3 className="text-2xl font-bold text-white">
                Mi Celular a tu medida
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Personaliza exactamente qué controles aparecen en pantalla, recibe notificaciones
                con lectura inteligente por voz y responde con un toque mientras mantienes la
                vista en la vía.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex items-center gap-2 text-slate-200">
                  <Navigation className="w-4 h-4 text-sky-400 shrink-0" />
                  Envío directo de destinos
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex items-center gap-2 text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  Compatible con Android actual
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden border border-slate-800">
              <Image
                src="/images/hero_ecosystem.webp"
                alt="Sincronización entre Kazevel OS y Kazevel Air"
                width={1600}
                height={900}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
