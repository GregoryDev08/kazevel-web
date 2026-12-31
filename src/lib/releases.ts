export const SITE_CONFIG = {
  brand: "Kazevel",
  osName: "Kazevel OS",
  airName: "Kazevel Air",
  developer: "GreSoft Automotive",
  location: "Latacunga, Ecuador",
  whatsappNumber: "593999773926",
  whatsappDisplay: "+593 99 977 3926",
  email: "gtipan393@gmail.com",
  githubReleasesRepo: "GregoryDev08/KazevelOS",
  defaultOsDownloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/v11.5",
  defaultAirDownloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/air-v2.0.0",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ReleaseInfo {
  app: "os" | "air";
  tag: string;
  version: string;
  title: string;
  notes: string;
  downloadUrl: string;
  sizeBytes: number;
  publishedAt: string;
  isPrerelease: boolean;
}

export interface DualReleasesResponse {
  os: ReleaseInfo;
  air: ReleaseInfo;
  source: "github" | "fallback";
  updatedAt: string;
}

export const FALLBACK_RELEASES: DualReleasesResponse = {
  os: {
    app: "os",
    tag: "v11.5",
    version: "11.5",
    title: "Kazevel OS v11.5",
    notes:
      "Kazevel Navegador Pro (5 estilos, rutas alternativas, voz, reportes viales y mapas offline por país, ciudad o radio), Video local + Waze en Split-Drive y Modular, OBD-II Pro en vivo con alertas preventivas, cronómetro 0–100 / ¼M, combustible adaptativo, rastreo GPS con geocerca y Modo Robo, Mi Celular tipo smartphone real, filtro nocturno y Mi Garaje con foto propia.",
    downloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/v11.5",
    sizeBytes: 4_033_692,
    publishedAt: "2026-12-31T20:30:00Z",
    isPrerelease: false,
  },
  air: {
    app: "air",
    tag: "air-v2.0.0",
    version: "2.0.0",
    title: "Kazevel Air v2.0.0",
    notes:
      "Barra flotante Isla con Luz + botón radial '+' personalizable, 4 pestañas enfocadas (Audio/Auto/Apps/Enlace), Mi Garaje con foto propia + 15 modelos, rendimiento real adaptativo con gráfica y reporte mensual, compartir rutas a Kazevel Map (Casa/Trabajo), alertas en segundo plano de encendido/geocerca, filtro nocturno Copiloto y widget MyCarWidget renovado.",
    downloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/air-v2.0.0",
    sizeBytes: 12_000_000,
    publishedAt: "2026-12-31T20:30:00Z",
    isPrerelease: false,
  },
  source: "fallback",
  updatedAt: new Date().toISOString(),
};

export async function fetchLatestKazevelReleases(): Promise<DualReleasesResponse> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "KazevelWeb/1.0",
    };
    if (process.env.GITHUB_READ_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_READ_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/repos/${SITE_CONFIG.githubReleasesRepo}/releases?per_page=15`,
      { headers, next: { revalidate: 300 } }
    );
    if (!res.ok) return FALLBACK_RELEASES;

    const list = (await res.json()) as Array<{
      tag_name: string;
      name: string;
      body: string;
      draft: boolean;
      prerelease: boolean;
      published_at: string;
      html_url: string;
      assets: Array<{
        name: string;
        size: number;
        browser_download_url: string;
      }>;
    }>;

    let osRel = FALLBACK_RELEASES.os;
    let airRel = FALLBACK_RELEASES.air;
    let foundOs = false;
    let foundAir = false;

    for (const rel of list) {
      if (rel.draft) continue;
      const tag = rel.tag_name || "";
      const isAir = /^air-v/i.test(tag);
      const apks = (rel.assets || []).filter((a) => a.name.toLowerCase().endsWith(".apk"));
      const apk =
        apks.find((a) => a.name.toLowerCase().includes("full")) ||
        apks.find((a) => !a.name.toLowerCase().includes("safe")) ||
        apks[0];

      if (isAir && !foundAir) {
        airRel = {
          app: "air",
          tag,
          version: tag.replace(/^air-v/i, ""),
          title: rel.name || `Kazevel Air ${tag}`,
          notes: (rel.body || FALLBACK_RELEASES.air.notes).trim(),
          downloadUrl: apk?.browser_download_url || rel.html_url,
          sizeBytes: apk?.size || FALLBACK_RELEASES.air.sizeBytes,
          publishedAt: rel.published_at || FALLBACK_RELEASES.air.publishedAt,
          isPrerelease: rel.prerelease,
        };
        foundAir = true;
      } else if (!isAir && !foundOs) {
        osRel = {
          app: "os",
          tag,
          version: tag.replace(/^v/i, ""),
          title: rel.name || `Kazevel OS ${tag}`,
          notes: (rel.body || FALLBACK_RELEASES.os.notes).trim(),
          downloadUrl: apk?.browser_download_url || rel.html_url,
          sizeBytes: apk?.size || FALLBACK_RELEASES.os.sizeBytes,
          publishedAt: rel.published_at || FALLBACK_RELEASES.os.publishedAt,
          isPrerelease: rel.prerelease,
        };
        foundOs = true;
      }
      if (foundOs && foundAir) break;
    }

    return {
      os: osRel,
      air: airRel,
      source: foundOs || foundAir ? "github" : "fallback",
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return FALLBACK_RELEASES;
  }
}
