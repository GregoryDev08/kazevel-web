export interface CockpitTheme {
  id: string;
  name: string;
  tagline: string;
  accent: string;
  secondary: string;
  bgDark: string;
  bgLight: string;
  cardBg: string;
  style: "glass" | "hud" | "minimal" | "retro";
}

export const COCKPIT_THEMES: CockpitTheme[] = [
  {
    id: "modular",
    name: "Modular Adaptive Glass",
    tagline: "Reorganiza módulos libremente con día/noche y acento",
    accent: "#FF2A54",
    secondary: "#00E5FF",
    bgDark: "linear-gradient(135deg, #060A12 0%, #111827 55%, #1E0D19 100%)",
    bgLight: "linear-gradient(135deg, #EEF2F7 0%, #E2E8F0 60%, #FCE7F3 100%)",
    cardBg: "rgba(15, 23, 42, 0.72)",
    style: "glass",
  },
  {
    id: "jdm",
    name: "JDM Midnight",
    tagline: "Estética nocturna de coupé japonés con alto contraste",
    accent: "#FF2A54",
    secondary: "#F59E0B",
    bgDark: "linear-gradient(135deg, #05070B 0%, #160912 60%, #090D16 100%)",
    bgLight: "linear-gradient(135deg, #F1F5F9 0%, #FEE2E2 100%)",
    cardBg: "rgba(10, 12, 20, 0.85)",
    style: "hud",
  },
  {
    id: "cyber",
    name: "Cyber HUD",
    tagline: "Telemetría eléctrica en cian y líneas tácticas",
    accent: "#00E5FF",
    secondary: "#A855F7",
    bgDark: "linear-gradient(135deg, #040914 0%, #071A2B 55%, #110B29 100%)",
    bgLight: "linear-gradient(135deg, #ECFEFF 0%, #EDE9FE 100%)",
    cardBg: "rgba(6, 18, 32, 0.78)",
    style: "hud",
  },
  {
    id: "luxury",
    name: "Luxury Lounge",
    tagline: "Acabado elegante, limpio y suave para viajes largos",
    accent: "#F59E0B",
    secondary: "#E2E8F0",
    bgDark: "linear-gradient(135deg, #0B0D12 0%, #1C1917 65%, #111827 100%)",
    bgLight: "linear-gradient(135deg, #FAF8F5 0%, #EFEAE2 100%)",
    cardBg: "rgba(24, 24, 27, 0.76)",
    style: "minimal",
  },
  {
    id: "bento",
    name: "Bento AMOLED",
    tagline: "Negro puro con tarjetas organizadas para pantallas OLED",
    accent: "#10B981",
    secondary: "#00E5FF",
    bgDark: "linear-gradient(180deg, #000000 0%, #05090E 100%)",
    bgLight: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
    cardBg: "rgba(12, 16, 23, 0.92)",
    style: "minimal",
  },
  {
    id: "overland",
    name: "Overland Tactical",
    tagline: "Aventura todoterreno con brújula visual y contraste",
    accent: "#84CC16",
    secondary: "#F59E0B",
    bgDark: "linear-gradient(135deg, #080E0A 0%, #142218 65%, #1C1A12 100%)",
    bgLight: "linear-gradient(135deg, #F0FDF4 0%, #FEF3C7 100%)",
    cardBg: "rgba(12, 22, 15, 0.82)",
    style: "hud",
  },
  {
    id: "retro",
    name: "Retro Synth",
    tagline: "Neón magenta y atardecer ochentero con sabor arcade",
    accent: "#EC4899",
    secondary: "#00E5FF",
    bgDark: "linear-gradient(135deg, #14061E 0%, #2A0A35 55%, #07192C 100%)",
    bgLight: "linear-gradient(135deg, #FDF2F8 0%, #CFFAFE 100%)",
    cardBg: "rgba(26, 10, 38, 0.8)",
    style: "retro",
  },
  {
    id: "split",
    name: "Split Drive",
    tagline: "Mapa protagonista junto al control multimedia",
    accent: "#38BDF8",
    secondary: "#10B981",
    bgDark: "linear-gradient(135deg, #050A14 0%, #0F172A 100%)",
    bgLight: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)",
    cardBg: "rgba(15, 23, 42, 0.8)",
    style: "minimal",
  },
  {
    id: "classic",
    name: "Kazevel Classic",
    tagline: "Diseño icónico centrado en tu vehículo y telemetría",
    accent: "#FF2A54",
    secondary: "#F472B6",
    bgDark: "linear-gradient(135deg, #070B14 0%, #1B1024 60%, #0A0F1A 100%)",
    bgLight: "linear-gradient(135deg, #FFF1F2 0%, #F1F5F9 100%)",
    cardBg: "rgba(17, 16, 28, 0.82)",
    style: "glass",
  },
];

export interface EcosystemFeature {
  title: string;
  description: string;
  tag: string;
}

export const OS_FEATURES: EcosystemFeature[] = [
  {
    title: "9 temas y modo Modular",
    description:
      "Acomoda mapas, reloj, música y controles a tu gusto con día/noche automático y color de acento.",
    tag: "Personalización",
  },
  {
    title: "Navegación en pantalla",
    description:
      "Usa Waze o Google Maps directamente junto a tus controles o en pantalla dividida.",
    tag: "Multitarea",
  },
  {
    title: "Barra Liquid Glass",
    description:
      "Acceso rápido a Inicio, Apps y Atrás con íconos que solo aparecen cuando están activos.",
    tag: "Ergonomía",
  },
  {
    title: "Viajes, Valet y Mantenimiento",
    description:
      "Historial automático de recorridos, modo Valet con PIN y recordatorios de servicio por kilometraje.",
    tag: "Inteligencia",
  },
  {
    title: "Reloj con herramientas",
    description:
      "Toca la hora para usar cronómetro con vueltas y temporizador con alarma sonora.",
    tag: "Utilidades",
  },
  {
    title: "Voz opcional descargable",
    description:
      "Descarga las voces cuando tu radio tenga internet para recibir avisos hablados claros.",
    tag: "Ligero",
  },
];

export const AIR_FEATURES: EcosystemFeature[] = [
  {
    title: "Control inalámbrico total",
    description:
      "Dial táctil de volumen, pistas, fuentes de audio, sintonizador FM/AM y acceso a apps del radio.",
    tag: "Control",
  },
  {
    title: "Notificaciones y llamadas",
    description:
      "Elige qué apps proyectar en el radio, oculta texto con modo privacidad y envía respuestas rápidas.",
    tag: "Conectividad",
  },
  {
    title: "Auto estacionado y destinos",
    description:
      "Guarda automáticamente dónde quedó tu auto y envía ubicaciones desde Maps o Waze al radio.",
    tag: "GPS",
  },
  {
    title: "Respaldo y datos en vivo",
    description:
      "Resguarda la información de tu vehículo y actualiza odómetro o combustible desde el teléfono.",
    tag: "Sincronización",
  },
  {
    title: "Widgets de inicio",
    description:
      "Consulta odómetro, gasolina y estacionamiento desde la pantalla principal de tu celular.",
    tag: "Acceso rápido",
  },
  {
    title: "Alarma opcional (OFF de fábrica)",
    description:
      "Habilita apertura, cierre, maletero y silencio solo si tu auto cuenta con módulo compatible.",
    tag: "Opcional",
  },
];

export interface ServicePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  accent: "cyan" | "crimson" | "neutral";
  featured?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: "free",
    name: "Edición Libre",
    price: "Gratis",
    period: "Descarga directa",
    accent: "cyan",
    description:
      "Todo el ecosistema Kazevel OS y Kazevel Air listo para instalar hoy en tu radio y celular Android.",
    features: [
      "Kazevel OS con los 9 temas visuales y modo Modular",
      "Kazevel Air con control inalámbrico, puente y widgets",
      "Historial de viajes, modo Valet y recordatorios",
      "Actualizaciones automáticas incluidas",
      "Control de alarma opcional (desactivado de fábrica)",
    ],
    ctaLabel: "Ir a descargas",
    whatsappMessage: "Hola GreSoft Automotive, quiero información para instalar Kazevel OS y Kazevel Air gratis.",
  },
  {
    id: "custom",
    name: "Cabina Personalizada",
    price: "A medida",
    period: "Cotización única",
    accent: "crimson",
    featured: true,
    description:
      "Adaptamos Kazevel OS al diseño, colores y foto real de tu vehículo con soporte dedicado.",
    features: [
      "Todo lo incluido en Edición Libre",
      "Gráficos personalizados con el modelo y color de tu auto",
      "Ajuste fino para la resolución de tu radio Android",
      "Puesta a punto guiada por WhatsApp",
      "Preparado para futuras compras y complementos in-app",
    ],
    ctaLabel: "Cotizar mi vehículo",
    whatsappMessage: "Hola GreSoft Automotive, quiero cotizar una Cabina Personalizada de Kazevel OS para mi vehículo.",
  },
  {
    id: "installer",
    name: "Talleres y Flotas",
    price: "Convenio",
    period: "Por volumen",
    accent: "neutral",
    description:
      "Ideal para instaladores de audio automotriz, concesionarios o flotas que buscan una experiencia diferenciadora.",
    features: [
      "Instalación y marca adaptada para tus clientes",
      "Soporte técnico prioritario en Ecuador y LATAM",
      "Actualizaciones gestionadas por lotes",
      "Asesoría en compatibilidad de radios y accesorios",
    ],
    ctaLabel: "Hablar con ventas",
    whatsappMessage: "Hola GreSoft Automotive, me interesa el convenio de Kazevel OS para taller / flota.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "¿Kazevel OS y Kazevel Air tienen algún costo?",
    a: "No. Ambas aplicaciones se ofrecen de forma gratuita como descarga directa. En el futuro podrás sumar packs visuales y complementos opcionales dentro de la app.",
  },
  {
    q: "¿Es obligatorio usar la función de alarma en el celular?",
    a: "No. La función de alarma por Bluetooth es completamente opcional y viene desactivada por defecto. Si tu vehículo no la necesita, permanece oculta.",
  },
  {
    q: "¿Qué necesito para instalar el ecosistema?",
    a: "Un radio con sistema Android para Kazevel OS y un teléfono Android con Bluetooth para Kazevel Air. Se conectan en segundos y no requieren cables.",
  },
  {
    q: "¿Puedo usar Waze o Google Maps dentro de la pantalla principal?",
    a: "Sí. Dependiendo de la versión de Android de tu radio, Kazevel OS los muestra en ventana integrada o en pantalla dividida para no perder tus controles.",
  },
  {
    q: "¿Cómo recibo soporte si tengo un radio especial o quiero personalizar mi auto?",
    a: "Puedes escribirnos directo por WhatsApp o correo desde la sección Soporte. Atendemos instalaciones personalizadas desde Latacunga para todo Ecuador y Latinoamérica.",
  },
];
