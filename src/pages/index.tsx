import { CTA } from "@/components/cta/CTA";
import { Customers } from "@/components/customers/Customers";
import Carousel from "@/components/features/carousel/Carousel";
import { CodeDemo } from "@/components/features/code/CodeDemo";
import { FeatureGrid } from "@/components/features/grid/FeatureGrid";
import { Stats } from "@/components/features/stats/Stats";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { Shivaji } from "@/components/features/scroll/Shivaji";
import { Logos } from "@/components/logos/Logos";
import { Pricing } from "@/components/pricing/Pricing";
import { Barlow } from "next/font/google";
import { Hero1 } from "@/components/ui/Hero1";
import Lanjam from "@/components/ui/Lanjam";
import {HeroHighlightDemo} from "@/components/ui/Lanjam1";

import { Supports } from "@/components/About/Supports";
import TimelineAnimation from "@/components/ui/scroll-text";
import { Folio } from "@/components/ui/Portfolio";





const barlowFont = Barlow({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function Home() {
  return (
    <main className={barlowFont.className}>
      <Hero1 />
      <FeatureGrid />
    
      <HeroHighlightDemo />
      <Folio />
    

      {/* <Supports /> */}
      <Stats />
      <TimelineAnimation />
   

      

      {/* <CodeDemo /> */}
      {/* <Carousel /> */}
      <Customers />
      
      {/* <Pricing /> */}
      <CTA />
      <Footer />
    </main>
  );
}
