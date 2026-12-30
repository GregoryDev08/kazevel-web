import { NextResponse } from "next/server";
import { fetchLatestKazevelReleases } from "@/lib/releases";

export const revalidate = 300;

export async function GET() {
  const data = await fetchLatestKazevelReleases();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
