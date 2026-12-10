import { FeatureSwitchKey } from "@nca/shared";
import { getPublicPlatformConfig, searchAdverts } from "@/lib/api-client";
import { HeroSection, CategoryGrid, HowItWorks } from "@/components/ui";
import HomeListings from "@/components/ui/HomeListings";

export default async function HomePage() {
  const [config, result] = await Promise.all([
    getPublicPlatformConfig(),
    searchAdverts({ limit: 50 }),
  ]);

  return (
    <div className="min-h-screen bg-nca-canvas text-slate-100">
      <HeroSection />
      <div className="mx-auto max-w-7xl space-y-2 px-4 pb-16 sm:px-6 lg:px-8">
        <CategoryGrid />
        <HomeListings
          items={result.items}
          featuredEnabled={config?.features?.[FeatureSwitchKey.FEATURED_ADVERTS] ?? true}
          isDemo={result.isDemo ?? false}
        />
        <HowItWorks />
      </div>
    </div>
  );
}
