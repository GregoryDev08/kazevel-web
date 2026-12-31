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
  tier: "free" | "pro";
}

export const COCKPIT_THEMES: CockpitTheme[] = [
  {
    id: "sound_stage",
    name: "Sound Stage Pro",
    tagline: "Edición tuning 1:1 (Open Show y SPL Carbon) con perilla cromada, VU y AMP real",
    accent: "#00F0FF",
    secondary: "#FF007A",
    bgDark: "linear-gradient(135deg, #060A14 0%, #10132A 55%, #090C14 100%)",
    bgLight: "linear-gradient(135deg, #0B1120 0%, #1E293B 100%)",
    cardBg: "rgba(12, 18, 34, 0.85)",
    style: "hud",
    tier: "pro",
  },
  {
    id: "highway",
    name: "Highway Motion",
    tagline: "Carretera animada reactiva al GPS con EV Dark, Synthwave 80s y Day Pearl",
    accent: "#EC4899",
    secondary: "#00E5FF",
    bgDark: "linear-gradient(135deg, #14061E 0%, #2A0A35 55%, #07192C 100%)",
    bgLight: "linear-gradient(135deg, #FDF2F8 0%, #CFFAFE 100%)",
    cardBg: "rgba(26, 10, 38, 0.8)",
    style: "retro",
    tier: "pro",
  },
  {
    id: "modular",
    name: "Modular Grid 2.0",
    tagline: "4 diseños en 1 toque: Tesla Road, Bento Map, Clean Light y Car Audio",
    accent: "#38BDF8",
    secondary: "#FF2A54",
    bgDark: "linear-gradient(135deg, #060A12 0%, #111827 55%, #1E0D19 100%)",
    bgLight: "linear-gradient(135deg, #EEF2F7 0%, #E2E8F0 60%, #FCE7F3 100%)",
    cardBg: "rgba(15, 23, 42, 0.72)",
    style: "glass",
    tier: "pro",
  },
  {
    id: "jdm",
    name: "JDM Midnight Street",
    tagline: "Autopista nocturna japonesa con 3 relojes analógicos estilo Defi",
    accent: "#FF2A54",
    secondary: "#F59E0B",
    bgDark: "linear-gradient(135deg, #05070B 0%, #160912 60%, #090D16 100%)",
    bgLight: "linear-gradient(135deg, #F1F5F9 0%, #FEE2E2 100%)",
    cardBg: "rgba(10, 12, 20, 0.85)",
    style: "hud",
    tier: "pro",
  },
  {
    id: "cyber",
    name: "Cyber-Motorsport HUD",
    tagline: "Barra LED de velocidad GPS, hexágonos de telemetría e interruptores",
    accent: "#00E5FF",
    secondary: "#A855F7",
    bgDark: "linear-gradient(135deg, #040914 0%, #071A2B 55%, #110B29 100%)",
    bgLight: "linear-gradient(135deg, #ECFEFF 0%, #EDE9FE 100%)",
    cardBg: "rgba(6, 18, 32, 0.78)",
    style: "hud",
    tier: "pro",
  },
  {
    id: "overland",
    name: "Overland Tactical 4×4",
    tagline: "Aventura todoterreno con brújula, altitud, coordenadas y reserva",
    accent: "#F59E0B",
    secondary: "#84CC16",
    bgDark: "linear-gradient(135deg, #080E0A 0%, #142218 65%, #1C1A12 100%)",
    bgLight: "linear-gradient(135deg, #F0FDF4 0%, #FEF3C7 100%)",
    cardBg: "rgba(12, 22, 15, 0.82)",
    style: "hud",
    tier: "pro",
  },
  {
    id: "luxury",
    name: "Luxury OEM Minimalist",
    tagline: "Acabado claro perlado tipo Porsche / Mercedes con tarjetas Bento",
    accent: "#0284C7",
    secondary: "#E2E8F0",
    bgDark: "linear-gradient(135deg, #0B0D12 0%, #1C1917 65%, #111827 100%)",
    bgLight: "linear-gradient(135deg, #FAF8F5 0%, #EFEAE2 100%)",
    cardBg: "rgba(24, 24, 27, 0.76)",
    style: "minimal",
    tier: "free",
  },
  {
    id: "bento",
    name: "Bento AMOLED",
    tagline: "Negro puro con bordes luminosos esmeralda y azul para conducción nocturna",
    accent: "#10B981",
    secondary: "#00E5FF",
    bgDark: "linear-gradient(180deg, #000000 0%, #05090E 100%)",
    bgLight: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
    cardBg: "rgba(12, 16, 23, 0.92)",
    style: "minimal",
    tier: "free",
  },
  {
    id: "split",
    name: "Split-Drive Pro 70/30",
    tagline: "Mapa protagonista junto a telemetría, música y accesos rápidos",
    accent: "#38BDF8",
    secondary: "#10B981",
    bgDark: "linear-gradient(135deg, #050A14 0%, #0F172A 100%)",
    bgLight: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)",
    cardBg: "rgba(15, 23, 42, 0.8)",
    style: "minimal",
    tier: "free",
  },
  {
    id: "classic",
    name: "Kazevel OS Clásico",
    tagline: "Diseño icónico con minimapa, onda musical y tu vehículo protagonista",
    accent: "#FF2A54",
    secondary: "#F472B6",
    bgDark: "linear-gradient(135deg, #070B14 0%, #1B1024 60%, #0A0F1A 100%)",
    bgLight: "linear-gradient(135deg, #FFF1F2 0%, #F1F5F9 100%)",
    cardBg: "rgba(17, 16, 28, 0.82)",
    style: "glass",
    tier: "free",
  },
];

export interface GarageCar {
  id: string;
  name: string;
  brand: string;
  category: "Sedán" | "Hatch" | "SUV" | "4×4" | "Tuning";
  tier: "free" | "pro";
  ready: boolean;
  hasSeasonalPack?: boolean;
  image?: string;
}

export const ECUADOR_GARAGE: GarageCar[] = [
  { id: "kazevel_default", name: "Kazevel Concept", brand: "Kazevel", category: "Sedán", tier: "free", ready: true, image: "/garage/cars/kazevel_default.webp" },
  { id: "chevrolet_sail", name: "Chevrolet Sail", brand: "Chevrolet", category: "Sedán", tier: "free", ready: true, image: "/garage/cars/chevrolet_sail.webp" },
  { id: "kia_picanto", name: "Kia Picanto", brand: "Kia", category: "Hatch", tier: "free", ready: true, image: "/garage/cars/kia_picanto.webp" },
  { id: "chevrolet_corsa", name: "Chevrolet Corsa Evolution", brand: "Chevrolet", category: "Sedán", tier: "free", ready: true, hasSeasonalPack: true, image: "/garage/cars/chevrolet_corsa.webp" },
  { id: "toyota_hilux", name: "Toyota Hilux 4×4", brand: "Toyota", category: "4×4", tier: "free", ready: true, image: "/garage/cars/toyota_hilux.webp" },
  { id: "chevrolet_aveo", name: "Chevrolet Aveo Family", brand: "Chevrolet", category: "Sedán", tier: "free", ready: true, image: "/garage/cars/chevrolet_aveo.webp" },
  { id: "chevrolet_spark_gt", name: "Chevrolet Spark GT", brand: "Chevrolet", category: "Hatch", tier: "free", ready: true, image: "/garage/cars/chevrolet_spark_gt.webp" },
  { id: "hyundai_grand_i10", name: "Hyundai Grand i10", brand: "Hyundai", category: "Hatch", tier: "free", ready: true, image: "/garage/cars/hyundai_grand_i10.webp" },
  { id: "kia_rio", name: "Kia Rio / Soluto", brand: "Kia", category: "Sedán", tier: "free", ready: true, image: "/garage/cars/kia_rio.webp" },
  { id: "suzuki_swift", name: "Suzuki Swift Sport", brand: "Suzuki", category: "Hatch", tier: "free", ready: true, image: "/garage/cars/suzuki_swift.webp" },
  { id: "kia_sportage", name: "Kia Sportage", brand: "Kia", category: "SUV", tier: "free", ready: true, image: "/garage/cars/kia_sportage.webp" },
  { id: "hyundai_tucson", name: "Hyundai Tucson", brand: "Hyundai", category: "SUV", tier: "free", ready: true, image: "/garage/cars/hyundai_tucson.webp" },
  { id: "suzuki_grand_vitara", name: "Grand Vitara SZ", brand: "Suzuki", category: "SUV", tier: "free", ready: true, image: "/garage/cars/suzuki_grand_vitara.webp" },
  { id: "chevrolet_dmax", name: "Chevrolet D-Max 4×4", brand: "Chevrolet", category: "4×4", tier: "free", ready: true, image: "/garage/cars/chevrolet_dmax.webp" },
  { id: "honda_civic", name: "Honda Civic Tuning", brand: "Honda", category: "Tuning", tier: "free", ready: true, image: "/garage/cars/honda_civic.webp" },
];

export interface EcosystemFeature {
  title: string;
  description: string;
  tag: string;
}

export const OS_FEATURES: EcosystemFeature[] = [
  {
    title: "APK ultraligero (~4–5 MB)",
    description:
      "Motor de voz neural opcional fuera del APK base: instalación instantánea en cualquier radio, tablet o celular.",
    tag: "Ultraligero",
  },
  {
    title: "10 temas y Sound Stage Pro 1:1",
    description:
      "Chasis 3D reales en Open Show (Cyan/Magenta) y SPL Carbon (Red/Lime) con perilla cromada, VU y AMP real.",
    tag: "Diseño 3D",
  },
  {
    title: "Centro de Control v3",
    description:
      "Carrusel visual deslizable con miniaturas reales (cero muros de texto), cabecera rápida y slider de velocímetro.",
    tag: "UX",
  },
  {
    title: "Garaje Ecuador gratis y bajo demanda",
    description:
      "Todos los modelos (~35 KB c/u), 8 colores de pintura HSV y luces dinámicas gratis. Solo las variantes automáticas por fecha son Pro.",
    tag: "Cloud",
  },
  {
    title: "Kazevel Navegador Pro + Video",
    description:
      "5 estilos (Auto, Noche, Día, Satélite y Vector), rutas alternativas, voz, reportes y mapas offline por país, ciudad o radio. Video + Waze en Split-Drive.",
    tag: "Navegación",
  },
  {
    title: "OBD-II Pro y 0–100 / ¼M",
    description:
      "Lectura ELM327 en vivo (RPM, °C, voltaje, fallas DTC) con alertas preventivas y cronómetro deportivo integrado.",
    tag: "Motor Pro",
  },
  {
    title: "Rastreo, Geocerca y Modo Robo",
    description:
      "Alertas de encendido y movimiento desde tu radio con bloqueo remoto por PIN, filtro nocturno y brillo rápido.",
    tag: "Seguridad",
  },
];

export const AIR_FEATURES: EcosystemFeature[] = [
  {
    title: "Kazevel Air v2.0 + Botón '+'",
    description:
      "Barra flotante estilo Isla con Luz y botón radial personalizable para volumen, fuentes, AMP y accesos rápidos.",
    tag: "Diseño v2",
  },
  {
    title: "Mi Garaje y Foto propia",
    description:
      "Muestra tu propio vehículo subiendo tu foto o cambia entre los 15 modelos del catálogo Ecuador sincronizado con el radio.",
    tag: "Garaje",
  },
  {
    title: "Rendimiento real adaptativo",
    description:
      "Aprende automáticamente tu consumo en km/gal con cada tanqueada, grafica la tendencia y exporta reportes mensuales.",
    tag: "Combustible",
  },
  {
    title: "Auto estacionado y Compartir",
    description:
      "Guarda dónde quedó tu auto al desconectar Bluetooth y comparte rutas desde Maps, Waze o WhatsApp directo al radio.",
    tag: "GPS",
  },
  {
    title: "Widgets y Alertas en vivo",
    description:
      "Widget renovado con autonomía, km/gal y botón Mapa; alertas de encendido, geocerca, OBD-II y Copiloto nocturno.",
    tag: "Acceso rápido",
  },
  {
    title: "Alarma opcional (OFF de fábrica)",
    description:
      "Habilita apertura, cierre, maletero, proximidad y silencio solo si tu auto cuenta con módulo compatible.",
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
    name: "Kazevel Free",
    price: "Gratis",
    period: "Para siempre",
    accent: "cyan",
    description:
      "Todo lo esencial en un APK ultraligero de ~4–5 MB, listo para instalar hoy sin bloqueos ni anuncios.",
    features: [
      "4 temas base (Clásico, Split-Drive, Bento AMOLED y Luxury)",
      "TODOS los modelos de Garaje Ecuador + 8 colores de pintura HSV y luces reales",
      "2 estilos de velocímetro deslizables (Esfera y HUD Digital)",
      "Navegación integrada, Barra Liquid Glass y reloj con cronómetro",
      "Foto propia de tu vehículo y actualizaciones OTA incluidas",
      "Kazevel Air básico (volumen, pistas, radio y estacionamiento)",
    ],
    ctaLabel: "Descargar gratis",
    whatsappMessage: "Hola GreSoft Automotive, quiero descargar Kazevel OS Free.",
  },
  {
    id: "pro",
    name: "Kazevel Pro",
    price: "Premium",
    period: "Activación por licencia",
    accent: "crimson",
    featured: true,
    description:
      "La experiencia completa 3D, personalización total de tu vehículo y automatización inteligente.",
    features: [
      "Los 10 temas completos (incluye Sound Stage Pro 3D, Highway Motion con tu auto real, Modular 2.0, Cyber, Overland y JDM)",
      "Los 6 estilos de velocímetro deslizables (incluye Anillo Audio SPL)",
      "Variantes automáticas por fecha (Navidad, Año Viejo, Carnaval, Halloween, San Valentín)",
      "Modo Valet por PIN, historial de viajes y Car Audio remoto desde Air",
      "Soporte prioritario y voz neural opcional descargable",
    ],
    ctaLabel: "Activar Kazevel Pro",
    whatsappMessage: "Hola GreSoft Automotive, quiero activar una licencia de Kazevel Pro para mi vehículo.",
  },
  {
    id: "installer",
    name: "Talleres y Flotas",
    price: "Convenio",
    period: "Por volumen",
    accent: "neutral",
    description:
      "Ideal para instaladores de car audio, concesionarios o flotas que buscan una cabina diferenciadora.",
    features: [
      "Licencias Kazevel Pro por volumen para tus clientes",
      "Pack exclusivo con el logo y foto de cada vehículo",
      "Soporte técnico prioritario en Ecuador y LATAM",
      "Asesoría en compatibilidad de radios y amplificadores",
    ],
    ctaLabel: "Hablar con ventas",
    whatsappMessage: "Hola GreSoft Automotive, me interesa el convenio de Kazevel OS para taller / flota.",
  },
];

export const PLAN_COMPARISON = [
  { feature: "Peso del APK base (voz neural opcional)", free: "~4–5 MB", pro: "~4–5 MB" },
  { feature: "Temas incluidos", free: "4 temas base", pro: "10 temas (incluye Sound Stage 3D)" },
  { feature: "Centro de Control v3 con carrusel visual", free: "Incluido", pro: "Incluido" },
  { feature: "Estilos de velocímetro deslizables", free: "2 estilos", pro: "6 estilos (incluye SPL Ring)" },
  { feature: "Garaje Ecuador bajo demanda", free: "Todos los modelos GRATIS", pro: "Todos los modelos GRATIS" },
  { feature: "Pintura automotriz HSV (8 colores)", free: "Incluido", pro: "Incluido" },
  { feature: "Luces volumétricas dinámicas ON/OFF", free: "Incluido", pro: "Incluido" },
  { feature: "Variantes automáticas por fechas", free: "—", pro: "Incluido (Navidad, Año Viejo, etc.)" },
  { feature: "Foto propia PNG/JPG", free: "Incluido", pro: "Incluido" },
  { feature: "Modo Valet e historial de viajes", free: "—", pro: "Incluido" },
  { feature: "Car Audio remoto (AMP / EQ / LOUD)", free: "—", pro: "Incluido" },
  { feature: "Voz del sistema Android", free: "Incluido", pro: "Incluido + voz neural opcional" },
  { feature: "Alarma Bluetooth opcional", free: "Opcional", pro: "Opcional + automatizaciones" },
];

export const FAQ_ITEMS = [
  {
    q: "¿Por qué Kazevel OS ahora pesa solo ~4–5 MB?",
    a: "Sacamos el motor pesado de voz neural del APK base para que se instale en segundos en cualquier radio, tablet o celular. De fábrica usa la voz del sistema y la voz neural queda como opción descargable.",
  },
  {
    q: "¿Cuál es la diferencia entre Kazevel Free y Kazevel Pro?",
    a: "Free incluye el launcher completo con 4 temas base, todos los modelos de Garaje Ecuador, 8 colores de pintura real, luces dinámicas y controles esenciales. Pro desbloquea los 6 temas premium (como Sound Stage Pro 3D y Highway Motion con tu auto real), los 6 velocímetros, variantes automáticas por fecha, Valet y Car Audio remoto.",
  },
  {
    q: "¿El auto que aparece en pantalla es descargable?",
    a: "Sí. Ya no incluimos un auto fijo personal. De fábrica viene el Kazevel Concept neutro, y desde Garaje Ecuador puedes bajar modelos ligeros (~35 KB) como Sail, Picanto, Corsa o Hilux, o subir la foto de tu propio auto.",
  },
  {
    q: "¿Es obligatorio usar la función de alarma en el celular?",
    a: "No. La alarma Bluetooth es completamente opcional y viene desactivada de fábrica.",
  },
  {
    q: "¿Cómo activo Kazevel Pro?",
    a: "Desde el Centro de Control → botón FREE / Activar Kazevel Pro ingresas tu código de activación, o nos escribes directo por WhatsApp para obtener tu licencia.",
  },
];
