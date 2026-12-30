"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown, Download, ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  AIR_FEATURES,
  FAQ_ITEMS,
  OS_FEATURES,
} from "@/data/catalog";

export function FeatureShowcase() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Unified Brand Identity Banner */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
          >
            <Image
              src="/brand/kazevel_identity_banner.png"
              alt="Sistema de Identidad Unificado Kazevel OS y Kazevel Air"
              width={1600}
              height={740}
              className="w-full h-auto block"
            />
          </motion.div>
        </div>
      </section>

      {/* Dual Feature Bento Grids */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* OS Column */}
          <div className="rounded-3xl glass-surface p-6 sm:p-8 border-t-2 border-t-[#FF2A54]">
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/brand/kazevel_os_logo.png"
                alt="Kazevel OS"
                width={52}
                height={52}
                className="rounded-2xl border border-[#FF2A54]/60"
              />
              <div>
                <h3 className="text-2xl font-extrabold text-white">Kazevel OS</h3>
                <p className="text-xs font-mono text-[#FF6B8A]">
                  TODO EN LA PANTALLA DEL RADIO
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OS_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 hover:border-[#FF2A54]/45 transition-colors"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF6B8A]">
                    {f.tag}
                  </span>
                  <h4 className="mt-1 font-bold text-white text-sm">{f.title}</h4>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Air Column */}
          <div className="rounded-3xl glass-surface p-6 sm:p-8 border-t-2 border-t-[#00E5FF]">
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/brand/kazevel_air_logo.png"
                alt="Kazevel Air"
                width={52}
                height={52}
                className="rounded-2xl border border-[#00E5FF]/60"
              />
              <div>
                <h3 className="text-2xl font-extrabold text-white">Kazevel Air</h3>
                <p className="text-xs font-mono text-[#5CEEFF]">
                  TODO EN TU CELULAR ANDROID
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AIR_FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 hover:border-[#00E5FF]/45 transition-colors"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5CEEFF]">
                    {f.tag}
                  </span>
                  <h4 className="mt-1 font-bold text-white text-sm">{f.title}</h4>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                    {f.description}
                  </p>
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
                  className="rounded-2xl glass-surface border-white/10 overflow-hidden"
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
                      className={`w-5 h-5 text-[#00E5FF] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 text-center border border-white/15 bg-gradient-to-br from-[#FF2A54]/15 via-[#0B1222] to-[#00E5FF]/15 relative overflow-hidden">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Dale vida nueva a tu cabina hoy.
          </h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">
            Descarga <strong className="text-white">Kazevel OS</strong> y{" "}
            <strong className="text-white">Kazevel Air</strong> totalmente gratis, o
            solicita una edición personalizada para tu vehículo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> Sin suscripción obligatoria
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> Actualizaciones automáticas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> Soporte GreSoft Automotive
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/descargas"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-[#041016] bg-[#00E5FF] hover:bg-[#4AF0FF] transition-transform hover:scale-[1.03]"
            >
              <Download className="w-5 h-5" />
              Ir a descargas
            </Link>
            <Link
              href="/planes"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-white border border-white/20 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Ver planes y personalización
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
