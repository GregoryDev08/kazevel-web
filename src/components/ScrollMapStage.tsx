"use client";

import Image from "next/image";
import { Compass, MapPin, Shield, WifiOff } from "lucide-react";

export function ScrollMapStage() {
  return (
    <section id="navegacion" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Mapa Nativo y Sincronización
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
              Navegación clara, con o sin conexión
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Busca direcciones y puntos de interés con rutas reales, guía por carriles, recálculo
              automático y descarga de zonas sin conexión. También sincroniza tu destino desde Waze
              o Google Maps para verlo siempre en el tablero.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                Gasolineras, estacionamientos, restaurantes y más cerca de ti
              </div>
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                Guía de voz en español y vista táctica día o noche
              </div>
              <div className="flex items-center gap-3">
                <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
                Descarga zonas offline directamente desde el mapa
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-sky-400 shrink-0" />
                Permisos claros y controlables en todo momento
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl">
              <Image
                src="/images/in_car_night.webp"
                alt="Navegación táctica integrada en Kazevel OS"
                width={1280}
                height={720}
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
