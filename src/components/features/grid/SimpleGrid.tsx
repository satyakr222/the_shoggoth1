import React from "react";

import Image, { StaticImageData } from "next/image";
// Import SVG files
import first from "./../../../../public/cards/1.svg";
import second from "./../../../../public/cards/2.svg";
import third from "./../../../../public/cards/3.svg";
import fourth from "./../../../../public/cards/4.svg";
import fifth from "./../../../../public/cards/5.svg";
import sixth from "./../../../../public/cards/6.svg";





export const ServiceCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
    <Card
      iconSrc={first}
      title="Branding"
      description="Combining style and substance, we create a visual brand that represents your values, projects your personality and makes the perfect impression across every touch point."
    />
    <Card
      iconSrc={second}
      title="Web Design and Development"
      description="We create websites that are not only visually stunning but also user-friendly and functional. We use the latest technologies and best practices to ensure your website is fast, secure and easy to navigate."
    />

    <Card
      iconSrc={fourth}
      title="Marketing"
      description="Be the trendsetter with our smart marketing! We use cool ideas like meme marketing and team-ups with influencers to create excitement and connect with people."
    />
    <Card
      iconSrc={third}
      title="Video Production"
      description="Let your brand shine with our video production services. We create compelling videos that engage your audience, tell your story and leave a lasting impression."

    />
    <Card
      iconSrc={fifth}
      title="Photography"
      description="Capture the moment, win the crowd. Our stunning photos show your brand's true vibe and make it unforgettable. Great for ads, social media, or your website, our clicks speak for you."
    />
    <Card
      iconSrc={sixth}
      title="Graphic Design"
      description="Bold visuals, amazing designs! We turn your ideas into graphics that catch eyes and spark interest. From Instagram to hoardings, our designs make your brand look awesome."
    />
  </div>
);

const Card = ({
  icon,
  iconSrc,
  title,
  description,
}: {
  icon?: React.ReactNode;
  iconSrc?: StaticImageData | string;

  title: string;
  description: string;
}) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm flex-1 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-emerald-200 border border-emerald-50 cursor-pointer">
      <div className="mb-6">
        {iconSrc ? (
          <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-emerald-50 ring-1 ring-emerald-100 shadow-sm">
            <Image
              src={iconSrc}
              alt={title}
              fill
              sizes="64px"
              className="object-contain p-3"
            />
          </div>
        ) : (
          icon
        )}
      </div>
      <h3 className="text-2xl font-bold text-emerald-900 mb-4">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
};
