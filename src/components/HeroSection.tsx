"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Download, Sparkles } from "lucide-react";

interface HeroSectionProps {
  osVersion: string;
  airVersion: string;
}

export function HeroSection({ osVersion, airVersion }: HeroSectionProps) {
  return (
    <section className="relative flex flex-col items-center justify-start pt-28 pb-16 px-4 sm:px-6 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-32 w-[500px] h-[500px] rounded-full bg-sky-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute -top-12 -right-32 w-[500px] h-[500px] rounded-full bg-emerald-500/12 blur-[130px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-slate-700/70 bg-slate-900/70 backdrop-blur-md text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-slate-200">Ecosistema Automotriz</span>
          <span className="text-slate-500">·</span>
          <span className="text-white font-semibold">Kazevel OS {osVersion}</span>
          <span className="text-slate-500">+</span>
          <span className="text-sky-400 font-semibold">Air {airVersion}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06]">
          <span className="text-white">Tu vehículo, </span>
          <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
            en otra dimensión.
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          <strong className="text-white">Kazevel OS</strong> transforma tu pantalla automotriz en
          una cabina moderna y personalizable. <strong className="text-white">Kazevel Air</strong>{" "}
          la conecta sin cables con tu teléfono para gestionar audio, notificaciones, viajes y
          utilidades en tiempo real.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/descargas"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 shadow-[0_0_28px_rgba(56,189,248,0.3)] transition-all"
          >
            <Download className="w-5 h-5" />
            Descargar gratis
          </Link>
          <a
            href="#temas"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white border border-slate-700 bg-slate-900/70 hover:bg-slate-800 transition-all"
          >
            Explorar temas
            <ArrowDown className="w-4 h-4 text-sky-400" />
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto mt-12">
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-[0_30px_90px_rgba(0,0,0,0.65)] bg-slate-950">
          <Image
            src="/images/hero_ecosystem.webp"
            alt="Kazevel OS y Kazevel Air funcionando en conjunto"
            width={1600}
            height={900}
            priority
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
}
