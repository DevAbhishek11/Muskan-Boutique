import { Hero } from '@/components/Hero';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { QuickContact } from '@/components/QuickContact';
import { StoreInfo } from '@/components/StoreInfo';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProducts />
      <WhyChooseUs />
      <StoreInfo />
      <QuickContact />
    </div>
  );
}