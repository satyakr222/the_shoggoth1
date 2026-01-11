import React from "react";
import { MaxWidthWrapper } from "../utils/MaxWidthWrapper";
import { NavLogo } from "../navbar/NavLogo";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { IconType } from "react-icons";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-zinc-950 py-12">
      <MaxWidthWrapper className="relative z-20 grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
        <LogoColumn />
        <GenericColumn
          title="Company"
          links={[
            {
              title: "Services",
              href: "/#features",
            },
            {
              title: "Testimonials",
              href: "/#testimonials",
            },
            {
              title: "Pricing",
              href: "/#pricing",
            },
          ]}
        />
        <GenericColumn
          title="Legal"
          links={[
            {
              title: "Terms & Conditions",
              href: "/#",
            },
            {
              title: "Privacy Policy",
              href: "/#",
            },
            {
              title: "Refund Policy",
              href: "/#",
            },
          ]}
        />
        <GenericColumn
          title="Socials"
          links={[
            {
              title: "X",
              href: "https://x.com/PcubeCreatives",
              Icon: SiX,
              external: true,
            },
            {
              title: "LinkedIn",
              href: "https://www.linkedin.com/company/p-cube-creatives/about/?viewAsMember=true",
              Icon: SiLinkedin,
              external: true,
            },
            {
              title: "Instagram",
              href: "https://instagram.com/pcubecreatives?igshid=NTc4MTIwNjQ2YQ==",
              Icon: SiInstagram,
              external: true,
            },
            {
              title: "Youtube",
              href: "https://youtube.com/@Pcubecreatives",
              Icon: SiYoutube,
              external: true,
            },
            {
              title: "Facebook",
              href: "https://www.facebook.com/profile.php?id=61552593181457",
              Icon: SiFacebook,
              external: true,
            },
          ]}
        />
      </MaxWidthWrapper>
    </footer>
  );
};

const LogoColumn = () => {
  return (
    <div className="col-span-12 space-y-3 md:col-span-4">
      <NavLogo />
      <span className="mt-3 inline-block text-xs text-zinc-400">
        © PCube Creatives - All rights reserved.
      </span>
    </div>
  );
};

const GenericColumn = ({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string; Icon?: IconType; external?: boolean }[];
}) => {
  return (
    <div className="col-span-6 space-y-3 text-sm md:col-span-2">
      <span className="block text-base font-medium text-zinc-50">{title}</span>
      {links.map((l) => (
        <Link
          key={l.title}
          href={l.href}
          target={l.external ? "_blank" : undefined}
          rel={l.external ? "noreferrer" : undefined}
          className="flex items-center gap-2 text-zinc-400 transition-colors hover:text-zinc-200 hover:underline"
        >
          {l.Icon && <l.Icon />}
          {l.title}
        </Link>
      ))}
    </div>
  );
};
