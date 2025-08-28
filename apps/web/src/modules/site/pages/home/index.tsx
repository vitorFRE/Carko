import { HeroSection, PricingSection, Footer } from "./sections";

export default function HomePage() {
  return (
    <div className='min-h-screen'>
      <HeroSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
