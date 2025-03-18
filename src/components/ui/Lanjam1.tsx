"use client";
import { motion } from "framer-motion";
import { HeroHighlight, Highlight } from "../ui/hero-highlight";
import { SectionHeading } from "../utils/SectionHeading";
import { SectionSubheading } from "../utils/SectionSubheading";
import { Shivaji } from "../features/scroll/Shivaji";
import Image from "next/image";
import img1 from "./../../../public/gif/1.gif";
import { Logos1 } from "../features/grid/Logos1";


export function HeroHighlightDemo() {
  return (
    <div className="flex flex-col ">
      <HeroHighlight>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [20, -5, 0] }}
          transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
          className="text-2xl px-4 md:text-2xl lg:text-3xl font-bold text-neutral-700 dark:text-white max-w-4xl leading-relaxed lg:leading-snug text-center mx-auto"
        >
          Tired of Navigating the chaotic bazaar-of online marketing in india ? <span>😪</span>
          <div className="flex flex-col sm:flex-row w-full gap-4 max-w-full items-stretch">
            <div className="w-full sm:w-1/2">
              <div className="border border-dashed p-4 italic blink-border-on-color blink-surface-light blink-text-subdued min-h-40 h-full">
                <SectionSubheading>
                  <br />
                  <br />
                  We know how overwhelming it get trying to find the right medium to market your product or service. In india like it's culture there are myriad of options to choose ranging from finding the right influencer to the right platform to advertise.
                </SectionSubheading>
                <SectionSubheading>
                  Because every space is riddled with people that provide no value but just act as a middlemen between you and the actual service provider. The end result would not be much different as our beloved star in Shivji 😞
                </SectionSubheading>
              </div>
            </div>
            <div className="w-full sm:w-1/2">
              <div className="border border-dashed p-4 italic blink-border-on-color blink-surface-light blink-text-subdued min-h-40 h-full">
                <Image
                  src={img1}
                  className="w-full h-96 object-cover rounded-md"
                  alt=""
                />
              </div>
            </div>
          </div>
        </motion.h1>
      </HeroHighlight>
      <Shivaji />
      <Logos1/ >
     
    </div>
  );
}