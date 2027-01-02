import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PLAN_COMPARISON, SERVICE_PLANS } from "@/data/catalog";

export const metadata = {
  title: "Planes · Kazevel OS & Air",
  description: "Compara Kazevel Gratis y Kazevel Pro para elegir la mejor experiencia en tu vehículo.",
};

export default function PlanesPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400 mb-3">
          <Sparkles className="w-4 h-4" />
          Kazevel Gratis y Pro
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Empieza gratis. <span className="text-sky-400">Amplía cuando quieras.</span>
        </h1>
        <p className="mt-4 text-slate-400">
          Disfruta navegación real, reproducción multimedia automática, Garaje y conexión con tu
          teléfono desde el primer día. Con Kazevel Pro desbloqueas los 17 temas completos y
          funciones avanzadas de personalización.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {SERVICE_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-7 flex flex-col justify-between relative border bg-slate-950/85 ${
              plan.highlighted
                ? "border-sky-400/60 shadow-[0_0_40px_rgba(56,189,248,0.16)]"
                : "border-slate-800"
            }`}
          >
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-sky-400 text-slate-950 text-[10px] font-bold tracking-wider uppercase">
                {plan.badge}
              </span>
            )}
            <div>
              <h2 className="text-2xl font-extrabold text-white">{plan.name}</h2>
              <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white">{plan.priceLabel}</span>
                <span className="text-xs text-slate-400">{plan.billing}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={plan.ctaHref}
              className={`mt-8 w-full inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition ${
                plan.highlighted
                  ? "bg-sky-400 text-slate-950 hover:bg-sky-300"
                  : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              {plan.ctaLabel}
            </Link>
          </div>
        ))}
      </div>

      {/* Tabla comparativa */}
      <div className="mt-20 max-w-4xl mx-auto overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80">
        <div className="px-6 py-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white">Comparativa rápida</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3">Característica</th>
                <th className="px-6 py-3">Gratis</th>
                <th className="px-6 py-3 text-sky-400">Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {PLAN_COMPARISON.map((row) => (
                <tr key={row.feature}>
                  <td className="px-6 py-3.5 text-slate-200">{row.feature}</td>
                  <td className="px-6 py-3.5 text-slate-400">{row.free}</td>
                  <td className="px-6 py-3.5 text-emerald-300 font-medium">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
