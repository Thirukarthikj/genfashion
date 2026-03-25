import { HeroSection } from '@/components/home/hero-section';
import { CategoriesSection } from '@/components/home/categories-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { TrendingSection } from '@/components/home/trending-section';
import { ReviewsSection } from '@/components/home/reviews-section';
import { BrandsSection } from '@/components/home/brands-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <TrendingSection />
      <ReviewsSection />
      <BrandsSection />
    </>
  );
}
