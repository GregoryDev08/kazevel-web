"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";

interface HeroSectionProps {
  osVersion: string;
  airVersion: string;
}

export function HeroSection({ osVersion, airVersion }: HeroSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col items-center justify-start pt-28 pb-16 px-4 sm:px-6 overflow-hidden bg-carbon-grid"
    >
      {/* Dual atmospheric halos */}
      <div className="pointer-events-none absolute -top-24 -left-32 w-[520px] h-[520px] rounded-full bg-[#FF2A54]/20 blur-[120px] animate-pulse-slow" />
      <div className="pointer-events-none absolute -top-12 -right-32 w-[520px] h-[520px] rounded-full bg-[#00E5FF]/18 blur-[120px] animate-pulse-slow" />

      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-xs font-mono mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span className="text-slate-200">SISTEMA UNIFICADO</span>
          <span className="text-slate-500">•</span>
          <span className="text-[#FF6B8A] font-bold">OS v{osVersion}</span>
          <span className="text-slate-500">+</span>
          <span className="text-[#5CEEFF] font-bold">AIR v{airVersion}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06]"
        >
          <span className="text-white">Tu vehículo, </span>
          <span className="bg-gradient-to-r from-[#FF2A54] via-[#FF7A95] to-[#00E5FF] bg-clip-text text-transparent">
            en otra dimensión.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
        >
          <strong className="text-white">Kazevel OS</strong> convierte tu radio Android en
          una cabina deportiva adaptable. <strong className="text-white">Kazevel Air</strong>{" "}
          la enlaza sin cables con tu celular para controlar audio, notificaciones, viajes y
          seguridad en tiempo real.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/descargas"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-[#041016] bg-[#00E5FF] hover:bg-[#4AF0FF] shadow-[0_0_32px_rgba(0,229,255,0.38)] transition-all hover:scale-[1.03]"
          >
            <Download className="w-5 h-5" />
            Descargar gratis
          </Link>
          <Link
            href="#ecosistema"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-white border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all"
          >
            Explorar experiencia
            <ArrowDown className="w-4 h-4 text-[#FF2A54]" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll-linked Hero Showcase */}
      <motion.div
        style={{ y: heroY, scale: heroScale }}
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.3 }}
        className="relative z-10 w-full max-w-6xl mx-auto mt-12"
      >
        <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.7)] bg-[#060A12]">
          <Image
            src="/brand/kazevel_ecosystem_hero.webp"
            alt="Kazevel OS y Kazevel Air en conjunto"
            width={1280}
            height={720}
            priority
            className="w-full h-auto block"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060A12] via-transparent to-transparent opacity-60 pointer-events-none" />

          {/* Floating OS Badge */}
          <div className="hidden sm:flex items-center gap-2.5 absolute bottom-5 left-5 px-4 py-2 rounded-2xl bg-[#070B14]/85 backdrop-blur-xl border border-[#FF2A54]/45">
            <Image
              src="/brand/kazevel_os_logo.png"
              alt="Kazevel OS"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <div className="text-left leading-tight">
              <div className="text-xs font-extrabold text-white">Kazevel OS</div>
              <div className="text-[10px] font-mono text-[#FF6B8A]">CABINA • RADIO</div>
            </div>
          </div>

          {/* Floating Air Badge */}
          <div className="hidden sm:flex items-center gap-2.5 absolute bottom-5 right-5 px-4 py-2 rounded-2xl bg-[#070B14]/85 backdrop-blur-xl border border-[#00E5FF]/45">
            <Image
              src="/brand/kazevel_air_logo.png"
              alt="Kazevel Air"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <div className="text-left leading-tight">
              <div className="text-xs font-extrabold text-white">Kazevel Air</div>
              <div className="text-[10px] font-mono text-[#5CEEFF]">ENLACE • MÓVIL</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
