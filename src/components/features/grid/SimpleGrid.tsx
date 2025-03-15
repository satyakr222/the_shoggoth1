import React from "react";
import { FiPenTool, FiCode, FiShoppingBag } from "react-icons/fi";
import { IconType } from "react-icons";
import {
  FiCamera,
  FiBarChart2,
  FiImage,
} from "react-icons/fi";

export const ServiceCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
    <Card
      icon={<BrandingIcon />}
      title="Branding"
      description="Combining style and substance, we create a visual brand that represents your values, projects your personality and makes the perfect impression across every touch point."
    />
    <Card
      icon={<WebflowIcon />}
      title="Webflow Development"
      description="Whether you're promoting products or selling services, our Webflow powered web design service will help you be seen online, finding the balance between great design and intuitive user experience."
    />
    <Card
      icon={<ShopifyIcon />}
      title="Shopify Stores"
      description="We build bespoke eCommerce Websites with Shopify - the leading ecom platform. When we say bespoke, we don't mean adding your logo to a 'theme' and changing the colours. We design from the ground up and place every element with intention."
    />
    <Card
      icon={<FiBarChart2/>}
      title="Marketing"
      description="Be the trendsetter with our smart marketing! We use cool ideas like meme marketing and team-ups with influencers to create excitement and connect with people. Your brand will be the next big hit!"
    />
    <Card
      icon={<FiCamera/>}
      title="Photography"
      description="Capture the moment, win the crowd. Our stunning photos show your brand's true vibe and make it unforgettable. Great for ads, social media, or your website, our clicks speak for you."
    />
    <Card
      icon={<FiImage/>}
      title="Graphic Design"
      description="Bold visuals, amazing designs! We turn your ideas into graphics that catch eyes and spark interest. From Instagram to hoardings, our designs make your brand look awesome."
    />
  </div>
);

const Card = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm flex-1 flex flex-col">
      <div className="mb-6">{icon}</div>
      <h3 className="text-2xl font-bold text-black mb-4">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
};

// Custom SVG icons to match the image
const BrandingIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 30C20 25 25 20 30 15C35 20 40 25 40 30M20 30L40 30M20 30C20 35 25 40 30 45C35 40 40 35 40 30" stroke="black" strokeWidth="2"/>
    <circle cx="15" cy="20" r="5" stroke="black" strokeWidth="2"/>
  </svg>
);

const WebflowIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="40" height="20" rx="2" stroke="black" strokeWidth="2"/>
    <path d="M15 40C15 35 20 30 30 30C40 30 45 35 45 40C45 45 40 50 30 50C20 50 15 45 15 40Z" fill="black"/>
  </svg>
);

const ShopifyIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="40" height="30" rx="2" stroke="black" strokeWidth="2"/>
    <rect x="15" y="15" width="30" height="20" rx="1" stroke="black" strokeWidth="2"/>
    <path d="M20 45L40 45" stroke="black" strokeWidth="2"/>
  </svg>
);