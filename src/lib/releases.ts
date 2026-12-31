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
  defaultOsDownloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/v11.1",
  defaultAirDownloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/air-v1.0.2",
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
    tag: "v11.1",
    version: "11.1",
    title: "Kazevel OS v11.1",
    notes:
      "Probado en radio físico 8227L (API 27) y Samsung A54 (API 37): sincronización real AMP externo (`GPIO 24` + `external_amp_switch`), miniaturas en vivo de los 15 modelos de Garaje Ecuador, máscara de pintura HSV perfeccionada, centrado dinámico en Highway Motion, miniatura limpia Kazevel Concept y corrección de 'Not Provided'.",
    downloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/v11.1",
    sizeBytes: 3_976_000,
    publishedAt: "2026-12-31T16:40:00Z",
    isPrerelease: false,
  },
  air: {
    app: "air",
    tag: "air-v1.0.2",
    version: "1.0.2",
    title: "Kazevel Air v1.0.2",
    notes:
      "Tarjeta Car Audio remota (AMP/EQ/LOUD), automatizaciones de alarma opcionales (aproximación, agitación, cooldown, Quick Settings Tile, biometría) y variantes Full/Safe.",
    downloadUrl: "https://github.com/GregoryDev08/KazevelOS/releases/tag/air-v1.0.2",
    sizeBytes: 11_817_352,
    publishedAt: "2026-12-31T15:50:00Z",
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
