'use client';

import React, { useRef } from 'react';
import { Github } from 'lucide-react';
import { TimelineContent } from '@/components/ui/framer-timeline.tsx';
import { GradientHeading } from './GradientHeading';
import Image from "next/image";
import img from "./../../../public/gif/3.gif";
import img1 from "./../../../public/4.jpg";

function TimelineAnimation() {
  const aboutRef = useRef(null);
  const heroRef = useRef(null);

  return (
    <div id='about' className="bg-beige bg-dot-black/[0.2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <GradientHeading 
          size="xl" 
          className="text-center pt-12 pb-8 md:pt-16 md:pb-12 font-bold tracking-tight"
        >
          About Us
        </GradientHeading>

        {/* Section 1: Hero/About */}
        <section 
    
          ref={heroRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 py-8 md:py-12"
        >
          <TimelineContent animationNum={0} timelineRef={heroRef}>
            <div className="relative group">
              <Image
                src={img1}
                alt="Our journey beginning"
                className="w-full h-[400px] object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
                draggable={false}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
            </div>
          </TimelineContent>

          <div className="space-y-6">
            <TimelineContent animationNum={1} timelineRef={heroRef}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-black">
                From a Chai-Sutta 🚬 Dream to a Creative Force
              </h1>
            </TimelineContent>
            <TimelineContent animationNum={2} timelineRef={heroRef}>
              <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
                It all kicked off with a casual chat outside a pan shop—just a small idea over a cup of chai that grew into something massive. 
                P Cube Creatives was born from a passion to tell stories that resonate. Our name reflects the three magic steps of content creation: 
                pre-production, production, and post-production. What started with crafting killer content evolved as the digital world exploded, 
                pushing us to level up and redefine creativity.
              </p>
            </TimelineContent>
          </div>
        </section>

        {/* Section 2: The Shift - Image on right, Text on left */}
        <section 
          ref={aboutRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 py-8 md:py-12"
        >
          <div className="space-y-6">
            <TimelineContent animationNum={1} timelineRef={aboutRef}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-black">
                The Super ⭐️ Shift
              </h1>
            </TimelineContent>
            <TimelineContent animationNum={2} timelineRef={aboutRef}>
              <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
                Today, we’ve dived into influencer and meme marketing, plus UGC content creation. Why? Because these are the freshest ways to 
                connect brands with audiences—think viral memes that spark laughter or authentic influencer shoutouts. With our team of creative 
                rockstars, we’ve helped brands across India shine online. At P Cube Creatives, we don’t just follow trends—we set them, one epic 
                campaign at a time.
              </p>
            </TimelineContent>
            <TimelineContent animationNum={3} timelineRef={aboutRef}>
              <a
                href="https://x.com/naymur_dev"
                target="_blank"
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 shadow-md"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 120 109"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="fill-white"
                >
                  <path d="M94.5068 0H112.907L72.7076 46.172L120 109H82.9692L53.9674 70.8942L20.7818 109H2.3693L45.3666 59.6147L0 0H37.9685L64.1848 34.8292L94.5068 0ZM88.0484 97.9318H98.2448L32.4288 10.4872H21.4882L88.0484 97.9318Z" />
                </svg>
                Follow Us
              </a>
            </TimelineContent>
          </div>

          <TimelineContent animationNum={0} timelineRef={aboutRef}>
            <div className="relative group">
              <Image
                src={img}
                alt="Our creative evolution"
                className="w-full h-[400px] object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
            </div>
          </TimelineContent>
        </section>
      </div>
    </div>
  );
}

export default TimelineAnimation;