import { fetchLatestKazevelReleases } from "@/lib/releases";
import { HeroSection } from "@/components/HeroSection";
import { SplitMergeShowcase } from "@/components/SplitMergeShowcase";
import { ScrollMapStage } from "@/components/ScrollMapStage";
import { InteractiveLab } from "@/components/InteractiveLab";
import { FeatureShowcase } from "@/components/FeatureShowcase";

export const revalidate = 300;

export default async function HomePage() {
  const releases = await fetchLatestKazevelReleases();

  return (
    <>
      <HeroSection
        osVersion={releases.os.version}
        airVersion={releases.air.version}
      />
      <SplitMergeShowcase />
      <ScrollMapStage />
      <InteractiveLab />
      <FeatureShowcase />
    </>
  );
}
