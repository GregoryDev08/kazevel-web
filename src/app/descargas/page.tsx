import Image from "next/image";
import Link from "next/link";
import { Download, CheckCircle2, ShieldCheck, Smartphone, Radio } from "lucide-react";
import { fetchLatestKazevelReleases } from "@/lib/releases";
import { formatBytes, formatDateEs } from "@/lib/utils";

export const revalidate = 300;

export const metadata = {
  title: "Descargas · Kazevel OS & Kazevel Air",
  description: "Descarga gratuita de las últimas versiones oficiales de Kazevel OS y Kazevel Air.",
};

export default async function DescargasPage() {
  const { os, air, source } = await fetchLatestKazevelReleases();

  const cards = [
    {
      rel: os,
      logo: "/brand/kazevel_os_logo.png",
      subtitle: "Para tu radio Android del vehículo",
      accent: "#FF2A54",
      accentText: "text-[#38BDF8]",
      btnClass: "bg-[#FF2A54] hover:bg-[#FF466B] text-white shadow-[0_0_28px_rgba(255,42,84,0.35)]",
      borderClass: "border-[#FF2A54]/45",
      icon: Radio,
      reqs: [
        "Radio Android con pantalla horizontal",
        "Espacio libre recomendado: 120 MB",
        "Internet opcional para voces y mapas",
      ],
    },
    {
      rel: air,
      logo: "/brand/kazevel_air_logo.png",
      subtitle: "Para tu celular Android",
      accent: "#00E5FF",
      accentText: "text-[#5CEEFF]",
      btnClass: "bg-[#00E5FF] hover:bg-[#49EEFF] text-[#041016] shadow-[0_0_28px_rgba(0,229,255,0.35)]",
      borderClass: "border-[#00E5FF]/45",
      icon: Smartphone,
      reqs: [
        "Teléfono Android 7.0 o superior",
        "Bluetooth activado para vincular al radio",
        "Controles de alarma opcionales desde Ajustes",
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF] mb-3">
          <ShieldCheck className="w-4 h-4" />
          Descargas oficiales gratuitas
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Instala <span className="text-[#38BDF8]">Kazevel OS</span> &amp;{" "}
          <span className="text-[#5CEEFF]">Kazevel Air</span>
        </h1>
        <p className="mt-4 text-slate-400">
          {source === "github"
            ? "Versiones sincronizadas automáticamente con el canal oficial de lanzamientos."
            : "Últimas versiones estables disponibles para descarga directa."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {cards.map((c) => (
          <div
            key={c.rel.app}
            className={`rounded-3xl glass-surface p-7 sm:p-8 border ${c.borderClass} flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <Image
                    src={c.logo}
                    alt={c.rel.title}
                    width={64}
                    height={64}
                    className="rounded-2xl border border-white/15"
                  />
                  <div>
                    <h2 className="text-2xl font-extrabold text-white">{c.rel.title}</h2>
                    <p className="text-sm text-slate-400">{c.subtitle}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 ${c.accentText}`}>
                  v{c.rel.version}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6 text-xs font-mono">
                <div className="rounded-2xl bg-[#050912] border border-white/10 p-3">
                  <span className="text-slate-500 block">TAMAÑO</span>
                  <strong className="text-white text-sm">{formatBytes(c.rel.sizeBytes)}</strong>
                </div>
                <div className="rounded-2xl bg-[#050912] border border-white/10 p-3">
                  <span className="text-slate-500 block">PUBLICADO</span>
                  <strong className="text-white text-sm">{formatDateEs(c.rel.publishedAt)}</strong>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Novedades
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {c.rel.notes}
                </p>
              </div>

              <ul className="space-y-2 mb-8">
                {c.reqs.map((r) => (
                  <li key={r} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={c.rel.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-sm transition-all hover:scale-[1.01] ${c.btnClass}`}
            >
              <Download className="w-5 h-5" />
              Descargar {c.rel.title} (.apk)
            </a>
          </div>
        ))}
      </div>

      {/* Installation Guide */}
      <div className="mt-14 rounded-3xl glass-surface p-7 sm:p-8 border-white/10">
        <h2 className="text-xl font-extrabold text-white mb-6">
          Guía rápida de instalación en 3 pasos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {[
            {
              step: "01",
              title: "Descarga ambos APK",
              desc: "Instala Kazevel OS en el radio Android de tu vehículo y Kazevel Air en tu teléfono Android.",
            },
            {
              step: "02",
              title: "Vincula por Bluetooth",
              desc: "Empareja tu celular con el radio desde los ajustes de Bluetooth y abre Kazevel Air para conectarte.",
            },
            {
              step: "03",
              title: "Personaliza tu cabina",
              desc: "Elige tu tema favorito, ajusta los permisos opcionales (notificaciones, voces o alarma) y ¡a rodar!",
            },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <span className="font-mono text-xs font-bold text-[#00E5FF]">PASO {item.step}</span>
              <h3 className="font-bold text-white mt-1.5">{item.title}</h3>
              <p className="text-slate-400 text-xs mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          ¿Necesitas ayuda durante la instalación? Visita{" "}
          <Link href="/soporte" className="text-[#00E5FF] hover:underline">
            Soporte técnico
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
