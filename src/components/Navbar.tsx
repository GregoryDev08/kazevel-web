"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#ecosistema", label: "Ecosistema" },
  { href: "/#mapa", label: "Navegación" },
  { href: "/#laboratorio", label: "Laboratorio" },
  { href: "/planes", label: "Planes" },
  { href: "/soporte", label: "Soporte" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled
              ? "bg-[#080E1B]/85 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              : "bg-[#080E1B]/45 backdrop-blur-md border border-white/10"
          )}
        >
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="flex items-center -space-x-2">
              <Image
                src="/brand/kazevel_os_logo.png"
                alt="Kazevel OS"
                width={34}
                height={34}
                className="rounded-lg border border-[#FF2A54]/60 shadow-[0_0_12px_rgba(255,42,84,0.35)] transition-transform group-hover:-translate-x-0.5"
              />
              <Image
                src="/brand/kazevel_air_logo.png"
                alt="Kazevel Air"
                width={34}
                height={34}
                className="rounded-lg border border-[#00E5FF]/60 shadow-[0_0_12px_rgba(0,229,255,0.35)] transition-transform group-hover:translate-x-0.5"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wider text-white">
                KAZEVEL
              </span>
              <span className="block text-[10px] font-mono text-slate-400">
                by GreSoft Automotive
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/descargas"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-[#041016] bg-[#00E5FF] hover:bg-[#38EDFF] shadow-[0_0_24px_rgba(0,229,255,0.3)] transition-all hover:scale-[1.02]"
            >
              <Download className="w-4 h-4" />
              Descargar
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="md:hidden p-2 rounded-xl border border-white/10 text-slate-200 hover:bg-white/5"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 rounded-2xl bg-[#0A1120]/95 backdrop-blur-xl border border-white/15 p-3 shadow-2xl">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/descargas"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-[#041016] bg-[#00E5FF]"
              >
                <Download className="w-4 h-4" />
                Descargar APKs gratis
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
