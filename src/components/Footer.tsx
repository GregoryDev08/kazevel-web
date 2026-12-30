import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/releases";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#04070D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/brand/kazevel_os_logo.png"
                alt="Kazevel OS"
                width={38}
                height={38}
                className="rounded-lg border border-[#FF2A54]/50"
              />
              <Image
                src="/brand/kazevel_air_logo.png"
                alt="Kazevel Air"
                width={38}
                height={38}
                className="rounded-lg border border-[#00E5FF]/50"
              />
              <div>
                <div className="font-extrabold tracking-wide text-white">
                  Kazevel OS &amp; Kazevel Air
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Desarrollado por {SITE_CONFIG.developer}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Cabina deportiva digital para radios Android y enlace inalámbrico de
              bolsillo. Construido para evolucionar con nuevos temas, packs visuales
              y soporte directo.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300 mb-4">
              Explorar
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#ecosistema" className="hover:text-white transition-colors">
                  Ecosistema OS ↔ Air
                </Link>
              </li>
              <li>
                <Link href="/#laboratorio" className="hover:text-white transition-colors">
                  Laboratorio interactivo
                </Link>
              </li>
              <li>
                <Link href="/descargas" className="hover:text-[#00E5FF] transition-colors">
                  Centro de descargas
                </Link>
              </li>
              <li>
                <Link href="/planes" className="hover:text-[#FF2A54] transition-colors">
                  Planes y personalización
                </Link>
              </li>
              <li>
                <Link href="/soporte" className="hover:text-white transition-colors">
                  Soporte técnico
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300 mb-4">
              Contacto oficial
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={buildWhatsAppUrl("Hola GreSoft Automotive, tengo una consulta sobre Kazevel OS / Air.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#00E5FF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00E5FF]" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF2A54]" />
                {SITE_CONFIG.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.developer}. Todos los derechos reservados.
          </p>
          <p className="font-mono">
            Kazevel OS · Carmesí #FF2A54 &nbsp;|&nbsp; Kazevel Air · Cian #00E5FF
          </p>
        </div>
      </div>
    </footer>
  );
}
