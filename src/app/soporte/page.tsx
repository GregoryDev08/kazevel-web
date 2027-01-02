"use client";

import { useState } from "react";
import { Mail, MessageCircle, Send, MapPin, LifeBuoy } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/releases";

export default function SoportePage() {
  const [name, setName] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [topic, setTopic] = useState("Ayuda con instalación");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hola ${SITE_CONFIG.developer}, necesito soporte desde el portal Kazevel.`,
      name ? `Nombre: ${name}` : "",
      vehicle ? `Vehículo / Radio: ${vehicle}` : "",
      `Tema: ${topic}`,
      message ? `Detalle: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF] mb-3">
          <LifeBuoy className="w-4 h-4" />
          Centro de soporte oficial
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Estamos para <span className="text-[#38BDF8]">ayudarte.</span>
        </h1>
        <p className="mt-4 text-slate-400">
          ¿Dudas con la instalación, compatibilidad o personalización de tu vehículo?
          Contáctanos directamente con el equipo de {SITE_CONFIG.developer}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Direct Contact Cards */}
        <div className="lg:col-span-2 space-y-4">
          <a
            href={buildWhatsAppUrl("Hola GreSoft Automotive, necesito soporte con Kazevel OS / Air.")}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-3xl glass-surface p-6 border-emerald-400/35 hover:border-emerald-400/70 transition-colors"
          >
            <div className="flex items-center gap-3 text-emerald-400 font-bold mb-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp directo
            </div>
            <div className="text-lg font-extrabold text-white">{SITE_CONFIG.whatsappDisplay}</div>
            <p className="text-xs text-slate-400 mt-1">Respuesta rápida para instalaciones y soporte.</p>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="block rounded-3xl glass-surface p-6 border-[#00E5FF]/35 hover:border-[#00E5FF]/70 transition-colors"
          >
            <div className="flex items-center gap-3 text-[#00E5FF] font-bold mb-2">
              <Mail className="w-5 h-5" /> Correo electrónico
            </div>
            <div className="text-base font-bold text-white break-all">{SITE_CONFIG.email}</div>
            <p className="text-xs text-slate-400 mt-1">Cotizaciones, convenios y consultas generales.</p>
          </a>

          <div className="rounded-3xl glass-surface p-6 border-white/10">
            <div className="flex items-center gap-3 text-[#38BDF8] font-bold mb-2">
              <MapPin className="w-5 h-5" /> Desarrollador
            </div>
            <div className="text-base font-bold text-white">{SITE_CONFIG.developer}</div>
            <p className="text-xs text-slate-400 mt-1">{SITE_CONFIG.location} · Soporte remoto para toda Latinoamérica.</p>
          </div>
        </div>

        {/* Scalable Support Ticket Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 rounded-3xl glass-surface p-6 sm:p-8 border-white/15 space-y-4"
        >
          <h2 className="text-xl font-extrabold text-white">Enviar solicitud de soporte</h2>
          <p className="text-xs text-slate-400">
            Completa los datos para abrir tu solicitud lista en WhatsApp con toda la información
            de tu vehículo.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tu nombre</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="w-full rounded-xl bg-[#050912] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Vehículo o radio Android
              </label>
              <input
                type="text"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="Ej. Kia Rio 2020 / Radio 9 pulgadas"
                className="w-full rounded-xl bg-[#050912] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tipo de consulta</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl bg-[#050912] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
            >
              <option>Ayuda con instalación</option>
              <option>Compatibilidad con mi radio</option>
              <option>Diseño personalizado de vehículo</option>
              <option>Convenio para taller o flota</option>
              <option>Reportar un fallo</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Cuéntanos los detalles</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe brevemente qué necesitas..."
              className="w-full rounded-xl bg-[#050912] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#00E5FF]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#00E5FF] hover:bg-[#49EEFF] text-[#041016] font-bold text-sm transition-colors"
          >
            <Send className="w-4 h-4" />
            Abrir solicitud en WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
