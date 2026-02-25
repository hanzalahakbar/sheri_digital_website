import { HeroSection } from "@/components/home/HeroSection";
import { PopularCategories } from "@/components/home/PopularCategories";
import { BestOffers } from "@/components/home/BestOffers";
import { LifetimeDeals } from "@/components/home/LifetimeDeals";
import { StudySection } from "@/components/home/StudySection";
import {
  getDbFeaturedProducts,
  getDbProductsByCategory,
  dbProductToProduct,
} from "@/lib/admin-products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featuredRes, lifetimeRes, studyRes] = await Promise.all([
    getDbFeaturedProducts(4),
    getDbProductsByCategory("lifetime-deals", 4),
    getDbProductsByCategory("study-educational", 4),
  ]);

  const featured = featuredRes.data.map(dbProductToProduct);
  const lifetime = lifetimeRes.data.map(dbProductToProduct);
  const study = studyRes.data.map(dbProductToProduct);

  return (
    <>
      <HeroSection />
      <PopularCategories />
      <BestOffers products={featured} />
      <LifetimeDeals products={lifetime} />
      <StudySection products={study} />
    </>
  );
}
