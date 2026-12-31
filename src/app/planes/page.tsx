import Link from "next/link";
import { Check, MessageCircle, Sparkles, Store } from "lucide-react";
import { PLAN_COMPARISON, SERVICE_PLANS } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/releases";

export const metadata = {
  title: "Planes Free y Pro · Kazevel OS & Air",
  description: "Compara Kazevel Free (gratis para siempre) y Kazevel Pro con temas 3D, Garaje Ecuador y variantes por fecha.",
};

export default function PlanesPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B8A] mb-3">
          <Sparkles className="w-4 h-4" />
          Kazevel Free &amp; Kazevel Pro
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Empieza gratis. <span className="text-[#00E5FF]">Sube a Pro cuando quieras.</span>
        </h1>
        <p className="mt-4 text-slate-400">
          El APK base pesa solo <strong>~4–5 MB</strong>. Todos los modelos de Garaje Ecuador,
          pintura real y luces dinámicas son <strong>gratis</strong>; desbloquea los temas 3D y
          las variantes automáticas por fecha con Kazevel Pro.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SERVICE_PLANS.map((plan) => {
          const isFeatured = plan.featured;
          return (
            <div
              key={plan.id}
              className={`rounded-3xl glass-surface p-7 flex flex-col justify-between relative ${
                isFeatured
                  ? "border-[#FF2A54]/60 shadow-[0_0_50px_rgba(255,42,84,0.18)]"
                  : plan.accent === "cyan"
                  ? "border-[#00E5FF]/35"
                  : "border-white/15"
              }`}
            >
              {isFeatured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-400 text-[#1A1200] text-[10px] font-mono font-bold tracking-wider uppercase">
                  Más completo
                </span>
              )}

              <div>
                <h2 className="text-xl font-extrabold text-white">{plan.name}</h2>
                <p className="text-xs text-slate-400 mt-1.5 min-h-[36px]">{plan.description}</p>

                <div className="my-6 pb-6 border-b border-white/10">
                  <div className="text-4xl font-extrabold text-white">{plan.price}</div>
                  <div className="text-xs font-mono text-slate-400 mt-1">{plan.period}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.accent === "crimson"
                            ? "text-amber-400"
                            : plan.accent === "cyan"
                            ? "text-[#00E5FF]"
                            : "text-emerald-400"
                        }`}
                      />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {plan.id === "free" ? (
                <Link
                  href="/descargas"
                  className="w-full py-3.5 rounded-2xl text-center font-bold text-sm bg-[#00E5FF] text-[#041016] hover:bg-[#4BF0FF] transition-colors"
                >
                  {plan.ctaLabel}
                </Link>
              ) : (
                <a
                  href={buildWhatsAppUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-colors ${
                    isFeatured
                      ? "bg-amber-400 text-[#1A1200] hover:bg-amber-300"
                      : "bg-white/10 text-white hover:bg-white/15 border border-white/15"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {plan.ctaLabel}
                </a>
              )}
            </div>
          );
        })}
      </div>

      {/* Tabla comparativa Free vs Pro */}
      <div className="mt-16 rounded-3xl glass-surface border-white/10 overflow-hidden">
        <div className="px-6 py-5 border-b border-white/10">
          <h3 className="text-xl font-extrabold text-white">Comparativa rápida: Free vs. Pro</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-white/5 text-slate-300 font-mono text-xs uppercase">
                <th className="px-6 py-3.5">Función</th>
                <th className="px-6 py-3.5 text-emerald-400">Kazevel Free</th>
                <th className="px-6 py-3.5 text-amber-400">Kazevel Pro ★</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {PLAN_COMPARISON.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-3.5 text-slate-200 font-medium">{row.feature}</td>
                  <td className="px-6 py-3.5 text-slate-400">{row.free}</td>
                  <td className="px-6 py-3.5 text-amber-200 font-semibold">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Future In-App Marketplace Teaser */}
      <div className="mt-12 rounded-3xl glass-surface p-7 sm:p-8 border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-2xl bg-[#00E5FF]/15 border border-[#00E5FF]/35 text-[#00E5FF] shrink-0">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Garaje Ecuador y packs de temporada bajo demanda
            </h3>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Todos los modelos se descargan solo cuando los eliges (~35 KB c/u) para mantener el
              launcher siempre liviano y rápido en cualquier radio Android.
            </p>
          </div>
        </div>
        <Link
          href="/descargas"
          className="px-4 py-2 rounded-full text-xs font-mono font-bold text-[#041016] bg-[#00E5FF] shrink-0"
        >
          IR A DESCARGAS
        </Link>
      </div>
    </div>
  );
}
