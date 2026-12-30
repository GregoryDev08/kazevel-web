import Link from "next/link";
import { Check, MessageCircle, Sparkles, Store } from "lucide-react";
import { SERVICE_PLANS } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/releases";

export const metadata = {
  title: "Planes y Personalización · Kazevel OS & Air",
  description: "Descarga gratuita y opciones de cabina personalizada para vehículos, talleres y flotas.",
};

export default function PlanesPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B8A] mb-3">
          <Sparkles className="w-4 h-4" />
          Descarga gratuita &amp; servicios
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Empieza gratis. <span className="text-[#00E5FF]">Personaliza sin límites.</span>
        </h1>
        <p className="mt-4 text-slate-400">
          Hoy puedes usar el ecosistema completo sin costo. Si buscas un diseño único con tu
          vehículo o una solución para tu taller, te acompañamos directamente.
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
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#FF2A54] text-white text-[10px] font-mono font-bold tracking-wider uppercase">
                  Más solicitado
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
                            ? "text-[#FF6B8A]"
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
                      ? "bg-[#FF2A54] text-white hover:bg-[#FF466B]"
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

      {/* Future In-App Marketplace Teaser */}
      <div className="mt-14 rounded-3xl glass-surface p-7 sm:p-8 border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-2xl bg-[#00E5FF]/15 border border-[#00E5FF]/35 text-[#00E5FF] shrink-0">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Próximamente: Tienda de packs y complementos dentro de la app
            </h3>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Esta plataforma web ya está preparada para escalar con packs de vehículos 3D,
              nuevos temas visuales, respaldo en la nube y soporte integrado desde Kazevel OS
              y Kazevel Air.
            </p>
          </div>
        </div>
        <span className="px-4 py-2 rounded-full text-xs font-mono font-bold text-[#5CEEFF] bg-[#00E5FF]/10 border border-[#00E5FF]/30 shrink-0">
          EN DESARROLLO
        </span>
      </div>
    </div>
  );
}
