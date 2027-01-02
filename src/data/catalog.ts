export interface ThemeItem {
  id: string;
  name: string;
  category: string;
  shortTag: string;
  description: string;
  darkImage: string;
  lightImage: string;
  accent: string;
  hasRacing?: boolean;
}

export interface FeatureItem {
  title: string;
  desc: string;
  badge?: string;
}

export interface GarageCar {
  id: string;
  name: string;
  brand: string;
  category: "Sedán" | "Hatch" | "SUV" | "4×4" | "Tuning";
  image: string;
}

export interface ServicePlan {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  billing: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export const THEME_CATEGORIES = [
  "Todos",
  "Principal",
  "Elegancia y Conducción",
  "Deportivos y HUD",
  "Car Audio",
  "Carretera en Movimiento",
  "Todoterreno y Minimal",
] as const;

export const THEMES_CATALOG: ThemeItem[] = [
  {
    id: "gresoft_classic",
    name: "Kazevel OS",
    category: "Principal",
    shortTag: "Insignia",
    description: "Tablero principal con fondo panorámico limpio, mapa en vivo, clima, vehículo configurable y velocímetro adaptable.",
    darkImage: "/images/theme_gresoft_classic_dark.webp",
    lightImage: "/images/theme_gresoft_classic_light.webp",
    accent: "#38BDF8",
    hasRacing: true,
  },
  {
    id: "luxury_oem_minimalist",
    name: "Luxury OEM Minimalist",
    category: "Elegancia y Conducción",
    shortTag: "Salón",
    description: "Estética automotriz de galería con navegación integrada, estado del vehículo y reproducción limpia en día y noche.",
    darkImage: "/images/theme_luxury_oem_minimalist_dark.webp",
    lightImage: "/images/theme_luxury_oem_minimalist_light.webp",
    accent: "#0EA5E9",
  },
  {
    id: "split_drive_pro",
    name: "Split Drive 70/30",
    category: "Elegancia y Conducción",
    shortTag: "Navegación",
    description: "Mapa táctico amplio a la izquierda acompañado de velocidad, audio reactivo y acceso rápido al video local.",
    darkImage: "/images/theme_split_drive_pro_dark.webp",
    lightImage: "/images/theme_split_drive_pro_light.webp",
    accent: "#38BDF8",
  },
  {
    id: "cyber_motorsport_hud",
    name: "Cyber Motorsport HUD",
    category: "Deportivos y HUD",
    shortTag: "Competición",
    description: "Cabina de alto contraste con barra luminosa de velocidad, telemetría del vehículo y cronómetro deportivo.",
    darkImage: "/images/theme_cyber_motorsport_hud_dark.webp",
    lightImage: "/images/theme_cyber_motorsport_hud_light.webp",
    accent: "#00E5FF",
    hasRacing: true,
  },
  {
    id: "bento_amoled_pure_black",
    name: "Bento AMOLED Pure Black",
    category: "Todoterreno y Minimal",
    shortTag: "Alto Contraste",
    description: "Negro puro para conducción nocturna descansada y modo claro cerámico para el día.",
    darkImage: "/images/theme_bento_amoled_pure_black_dark.webp",
    lightImage: "/images/theme_bento_amoled_pure_black_light.webp",
    accent: "#10B981",
  },
  {
    id: "overland_tactical_4x4",
    name: "Overland Tactical 4x4",
    category: "Todoterreno y Minimal",
    shortTag: "Expedición",
    description: "Brújula, altitud, odometría y mapa en vivo con acabados tácticos inspirados en rutas de montaña.",
    darkImage: "/images/theme_overland_tactical_4x4_dark.webp",
    lightImage: "/images/theme_overland_tactical_4x4_light.webp",
    accent: "#F97316",
  },
  {
    id: "jdm_midnight_street",
    name: "JDM Midnight Street",
    category: "Deportivos y HUD",
    shortTag: "Nocturno",
    description: "Carretera de montaña al anochecer, instrumentos analógicos clásicos y acceso inmediato al modo Racing.",
    darkImage: "/images/theme_jdm_midnight_street_dark.webp",
    lightImage: "/images/theme_jdm_midnight_street_light.webp",
    accent: "#EF4444",
    hasRacing: true,
  },
  {
    id: "bento_map",
    name: "Bento Map",
    category: "Elegancia y Conducción",
    shortTag: "Modular",
    description: "Tres módulos equilibrados con reproductor reactivo, mapa en vivo, modo video y lectura del vehículo.",
    darkImage: "/images/theme_bento_map_dark.webp",
    lightImage: "/images/theme_bento_map_light.webp",
    accent: "#38BDF8",
  },
  {
    id: "tesla_road",
    name: "Tesla Road",
    category: "Carretera en Movimiento",
    shortTag: "Carril en Vivo",
    description: "Carril vertical infinito sincronizado con la velocidad real, vista del vehículo y control multimedia limpio.",
    darkImage: "/images/theme_tesla_road_dark.webp",
    lightImage: "/images/theme_tesla_road_light.webp",
    accent: "#22D3EE",
    hasRacing: true,
  },
  {
    id: "clean_light",
    name: "Clean Light",
    category: "Elegancia y Conducción",
    shortTag: "Sereno",
    description: "Superficies mate limpias sobre paisaje natural diurno y nocturno con mapa nativo y reproductor.",
    darkImage: "/images/theme_clean_light_dark.webp",
    lightImage: "/images/theme_clean_light_light.webp",
    accent: "#0EA5E9",
  },
  {
    id: "car_audio",
    name: "Car Audio",
    category: "Car Audio",
    shortTag: "Sonido",
    description: "Consola orientada a sonido automotriz con analizador en tiempo real, control de potencia y acceso rápido a ecualización.",
    darkImage: "/images/theme_car_audio_dark.webp",
    lightImage: "/images/theme_car_audio_light.webp",
    accent: "#06B6D4",
    hasRacing: true,
  },
  {
    id: "sound_stage_pro",
    name: "Sound Stage Pro",
    category: "Car Audio",
    shortTag: "Estudio",
    description: "Diseño en aluminio anodizado pensado para sistemas de audio avanzados con respuesta visual inmediata.",
    darkImage: "/images/theme_sound_stage_pro_dark.webp",
    lightImage: "/images/theme_sound_stage_pro_light.webp",
    accent: "#10B981",
    hasRacing: true,
  },
  {
    id: "open_show",
    name: "Open Show",
    category: "Car Audio",
    shortTag: "Exhibición",
    description: "Estética de escenario exterior en tonos cian y cobalto con interruptor de potencia y controles directos.",
    darkImage: "/images/theme_open_show_dark.webp",
    lightImage: "/images/theme_open_show_light.webp",
    accent: "#00E5FF",
    hasRacing: true,
  },
  {
    id: "spl_carbon",
    name: "SPL Carbon",
    category: "Car Audio",
    shortTag: "Carbono",
    description: "Fibra de carbono y metal mecanizado con velocímetro en cono subwoofer, perilla táctil y salida remota.",
    darkImage: "/images/theme_spl_carbon_dark.webp",
    lightImage: "/images/theme_spl_carbon_light.webp",
    accent: "#EF4444",
    hasRacing: true,
  },
  {
    id: "highway_ev_dark",
    name: "Highway Motion — EV Dark",
    category: "Carretera en Movimiento",
    shortTag: "Eléctrico",
    description: "Autopista nocturna infinita sincronizada con tu velocidad, frenos reactivos y minimapa en tiempo real.",
    darkImage: "/images/theme_highway_ev_dark_dark.webp",
    lightImage: "/images/theme_highway_ev_dark_light.webp",
    accent: "#38BDF8",
    hasRacing: true,
  },
  {
    id: "highway_synthwave_80s",
    name: "Highway Motion — Synthwave 80s",
    category: "Carretera en Movimiento",
    shortTag: "Retro",
    description: "Horizonte retro-futurista en ámbar, índigo y cian con carretera en perspectiva y minimapa en vivo.",
    darkImage: "/images/theme_highway_synthwave_80s_dark.webp",
    lightImage: "/images/theme_highway_synthwave_80s_light.webp",
    accent: "#F59E0B",
    hasRacing: true,
  },
  {
    id: "highway_day_pearl",
    name: "Highway Motion — Day Pearl",
    category: "Carretera en Movimiento",
    shortTag: "Diurno",
    description: "Colinas verdes luminosas y paneles perla con autopista en movimiento y mapa integrado.",
    darkImage: "/images/theme_highway_day_pearl_dark.webp",
    lightImage: "/images/theme_highway_day_pearl_light.webp",
    accent: "#0EA5E9",
  },
];

export const OS_FEATURES: FeatureItem[] = [
  {
    title: "17 temas independientes",
    desc: "Cada diseño cuenta con modo oscuro y modo claro completos, pensados para una lectura cómoda de día y de noche.",
    badge: "Personalización",
  },
  {
    title: "Navegación táctica con sincronización",
    desc: "Mapa completo con búsqueda real, puntos de interés, guía por carriles, zonas sin conexión y sincronización desde Waze o Google Maps.",
    badge: "Navegación",
  },
  {
    title: "Mi Celular personalizable",
    desc: "Recibe notificaciones con lectura por voz, respuestas rápidas y controles configurables en cuadrícula de 2×3 o 2×4.",
    badge: "Conectividad",
  },
  {
    title: "Garaje y perfil calibrable",
    desc: "Configura el vehículo, escala del velocímetro en km/h o mph, odómetro, viaje y rendimiento de combustible.",
    badge: "Vehículo",
  },
  {
    title: "Modo Racing y telemetría",
    desc: "Mide 0–100 km/h, 1/4 de milla, velocidad máxima e historial por vehículo en entorno cerrado.",
    badge: "Deportivo",
  },
  {
    title: "Video interno y USB automático",
    desc: "Detecta todos tus videos en memoria interna y unidades USB sin exigir carpetas fijas, separando cada origen.",
    badge: "Multimedia",
  },
];

export const AIR_FEATURES: FeatureItem[] = [
  {
    title: "Centro de control remoto",
    desc: "Ajusta audio, fuentes, brillo, temas y accesos directos de tu radio Android desde el teléfono.",
  },
  {
    title: "Notificaciones y respuestas seguras",
    desc: "Envía avisos al tablero, activa lectura inteligente por voz y responde con un toque mientras conduces.",
  },
  {
    title: "Estado y seguridad del vehículo",
    desc: "Consulta ubicación de estacionamiento, alertas de mantenimiento, modo valet y resumen de viajes.",
  },
  {
    title: "Respeto total a Android",
    desc: "Compatible con versiones actuales de Android utilizando únicamente permisos estándar y paneles oficiales del sistema.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "¿Funciona en cualquier pantalla de vehículo, tablet o celular?",
    a: "Sí. Kazevel OS se adapta automáticamente a pantallas panorámicas de radio, tablets y teléfonos en orientación horizontal o adaptable desde Ajustes.",
  },
  {
    q: "¿Los temas incluyen modo oscuro y modo claro?",
    a: "Sí. Los 17 temas independientes cambian entre modo oscuro y modo claro de forma automática según la hora o las luces, o de forma manual.",
  },
  {
    q: "¿Cómo funciona la sincronización con Waze y Google Maps?",
    a: "Al activar el permiso de notificaciones, Kazevel OS detecta tu navegación activa y muestra la ruta en el mapa integrado y en todos los minimapas.",
  },
  {
    q: "¿Debo guardar mis videos en una carpeta específica?",
    a: "No. El reproductor busca automáticamente tus videos en toda la memoria interna y en las memorias USB conectadas, organizándolos por origen.",
  },
  {
    q: "¿Kazevel Air funciona en Android recientes?",
    a: "Sí. Las utilidades compatibles operan directamente y los ajustes restringidos por Android abren el panel oficial del teléfono de forma segura.",
  },
];

export const ECUADOR_GARAGE: GarageCar[] = [
  { id: "chevrolet_corsa", name: "Corsa", brand: "Chevrolet", category: "Hatch", image: "/garage/cars/chevrolet_corsa.webp" },
  { id: "chevrolet_aveo", name: "Aveo", brand: "Chevrolet", category: "Sedán", image: "/garage/cars/chevrolet_aveo.webp" },
  { id: "chevrolet_sail", name: "Sail", brand: "Chevrolet", category: "Sedán", image: "/garage/cars/chevrolet_sail.webp" },
  { id: "chevrolet_spark_gt", name: "Spark GT", brand: "Chevrolet", category: "Hatch", image: "/garage/cars/chevrolet_spark_gt.webp" },
  { id: "chevrolet_dmax", name: "D-Max", brand: "Chevrolet", category: "4×4", image: "/garage/cars/chevrolet_dmax.webp" },
  { id: "honda_civic", name: "Civic", brand: "Honda", category: "Tuning", image: "/garage/cars/honda_civic.webp" },
  { id: "hyundai_grand_i10", name: "Grand i10", brand: "Hyundai", category: "Hatch", image: "/garage/cars/hyundai_grand_i10.webp" },
  { id: "hyundai_tucson", name: "Tucson", brand: "Hyundai", category: "SUV", image: "/garage/cars/hyundai_tucson.webp" },
  { id: "kia_picanto", name: "Picanto", brand: "Kia", category: "Hatch", image: "/garage/cars/kia_picanto.webp" },
  { id: "kia_rio", name: "Rio", brand: "Kia", category: "Sedán", image: "/garage/cars/kia_rio.webp" },
  { id: "kia_sportage", name: "Sportage", brand: "Kia", category: "SUV", image: "/garage/cars/kia_sportage.webp" },
  { id: "suzuki_grand_vitara", name: "Grand Vitara", brand: "Suzuki", category: "SUV", image: "/garage/cars/suzuki_grand_vitara.webp" },
  { id: "suzuki_swift", name: "Swift", brand: "Suzuki", category: "Hatch", image: "/garage/cars/suzuki_swift.webp" },
  { id: "toyota_hilux", name: "Hilux", brand: "Toyota", category: "4×4", image: "/garage/cars/toyota_hilux.webp" },
];

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: "free",
    name: "Kazevel Gratis",
    priceLabel: "$0",
    billing: "Para siempre",
    description: "Todo lo esencial para transformar tu pantalla automotriz sin costo.",
    features: [
      "Temas principales con modo oscuro y claro",
      "Mapa nativo con navegación y puntos de interés",
      "Reproductor musical y video interno/USB automático",
      "Conexión directa con Kazevel Air",
      "Catálogo de vehículos en Garaje",
    ],
    ctaLabel: "Descargar gratis",
    ctaHref: "/descargas",
  },
  {
    id: "pro",
    name: "Kazevel Pro",
    badge: "Recomendado",
    priceLabel: "Consultar",
    billing: "Licencia única o anual",
    description: "Experiencia completa para entusiastas del audio, el rendimiento y la personalización.",
    features: [
      "Todos los 17 temas independientes",
      "Sincronización completa desde Waze y Google Maps",
      "Modo Racing avanzado con historial por vehículo",
      "Packs visuales de temporada y personalización ampliada",
      "Soporte prioritario de GreSoft Automotive",
    ],
    highlighted: true,
    ctaLabel: "Solicitar licencia",
    ctaHref: "/soporte",
  },
];

export const PLAN_COMPARISON = [
  { feature: "Temas con modo oscuro y claro", free: "Principales", pro: "17 completos" },
  { feature: "Mapa nativo con búsqueda y rutas", free: "Incluido", pro: "Incluido" },
  { feature: "Video en memoria interna y USB", free: "Automático", pro: "Automático" },
  { feature: "Centro de control Mi Celular", free: "Incluido", pro: "Personalizable completo" },
  { feature: "Modo Racing y telemetría", free: "Básico", pro: "Historial por vehículo" },
  { feature: "Garaje y escala de velocímetro", free: "Incluido", pro: "Incluido" },
  { feature: "Ediciones de temporada", free: "—", pro: "Incluidas" },
];
