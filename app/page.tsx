import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Showcase } from '@/components/Showcase';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { FAQSection } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { PricingTier } from '@/types';
import pricingData from '@/constants/pricing.json';

// This is a Server Component. 
// In Next.js App Router, data fetching at the top level of a page 
// is equivalent to SSG/ISR depending on the fetch options.
// Since we're importing a JSON file, it's effectively SSG.

export default async function Home() {
  // Simulate fetching data from an external source for SSR/ISR demonstration
  // In a real app, you might fetch from a CMS or database here.
  const data: PricingTier[] = pricingData;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Pricing pricingData={data} />
      <Testimonials />
      <FAQSection />
      <CTA />
      <Footer />
    </main>
  );
}

// To demonstrate ISR, we can export a revalidate constant
export const revalidate = 3600; // Revalidate every hour
