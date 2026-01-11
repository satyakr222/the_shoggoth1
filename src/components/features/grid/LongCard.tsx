import React, { useEffect, useState } from "react";
import { CalloutChip } from "../../utils/CalloutChip";
import { Card } from "../../utils/Card";
import { AnimationProps, motion } from "framer-motion";
import {
  SiAuth0,
  SiBuildkite,
  SiGithub,
  SiPlanetscale,
  SiReact,
  SiSupabase,
  SiTwilio,
  SiZapier,
} from "react-icons/si";
import { FiBriefcase, FiPenTool, FiTarget } from "react-icons/fi";
{/* <div className="col-span-2 h-1400px sm:h-[209px]">
<Card className="relative overflow-hidden bg-gradient-to-r from-zinc-950 to-blue-950 border border-zinc-800 rounded-lg shadow-lg"> */}

export const LongCard = () => {
  return (
    <div className="col-span-2 h-fit  h-[300px]  lg:h-[300px]">
      <Card className="relative overflow-hidden bg-gradient-to-r from-zinc-950 to-emerald-950 border border-zinc-800 rounded-lg shadow-lg"> 
      <div className="absolute inset-0 z-0 opacity-10">
          <motion.svg
            width="100%"
            height="100%"
            viewBox="0 0 800 200"
            initial={{ opacity: 0.1 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          >
            <pattern
              id="brandPattern"
              patternUnits="userSpaceOnUse"
              width="50"
              height="50"
              patternTransform="rotate(45)"
            >
              <motion.path
                d="M25,0 L25,50 M0,25 L50,25"
                stroke="url(#brandGradient)"
                strokeWidth="0.5"
                initial={{ strokeWidth: 0.3 }}
                animate={{ strokeWidth: 0.8 }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
              />
            </pattern>
            <defs>
              <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#065F46" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#brandPattern)" />
          </motion.svg>
        </div>
        <div className="relative z-20 p-5">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CalloutChip>Branding Services</CalloutChip>
          </motion.div>
          
          <motion.p 
            className="mb-1.5 text-2xl font-bold text-white"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Branding
          </motion.p>
          
          <motion.p 
            className="max-w-sm text-zinc-300"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Kickstart your startup with our services exclusively crafted for laying foundation for your brand
          </motion.p>
          
          <motion.div 
            className="mt-4 flex gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-2 bg-emerald-900/30 px-3 py-1.5 rounded-full">
              <FiPenTool className="text-emerald-300" />
              <span className="text-sm text-emerald-100">Brand Identity</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-900/30 px-3 py-1.5 rounded-full">
              <FiTarget className="text-emerald-300" />
              <span className="text-sm text-emerald-100">Positioning</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-900/30 px-3 py-1.5 rounded-full">
              <FiBriefcase className="text-emerald-300" />
              <span className="text-sm text-emerald-100">Strategy</span>
            </div>
          </motion.div>
        </div>
      
        <div className="absolute bottom-0 right-0 top-0 z-10 w-48 bg-gradient-to-r from-zinc-950/0 to-zinc-950/80" />
        <SpinningLogos />
      </Card>
    </div>
  );
};

const SpinningLogos = () => {
  const { width } = useWindowSize();

  const [sizes, setSizes] = useState({
    radiusToCenterOfIcons: RADIUS_TO_CENTER_OF_ICONS.lg,
    iconWrapperWidth: ICON_WRAPPER_WIDTH.lg,
    ringPadding: RING_PADDING.lg,
    logoFontSize: LOGO_FONT_SIZE.lg,
  });

  useEffect(() => {
    if (!width) return;

    if (width < BREAKPOINTS.sm) {
      setSizes({
        radiusToCenterOfIcons: RADIUS_TO_CENTER_OF_ICONS.sm,
        iconWrapperWidth: ICON_WRAPPER_WIDTH.sm,
        ringPadding: RING_PADDING.sm,
        logoFontSize: LOGO_FONT_SIZE.sm,
      });
    } else if (width < BREAKPOINTS.md) {
      setSizes({
        radiusToCenterOfIcons: RADIUS_TO_CENTER_OF_ICONS.md,
        iconWrapperWidth: ICON_WRAPPER_WIDTH.md,
        ringPadding: RING_PADDING.md,
        logoFontSize: LOGO_FONT_SIZE.md,
      });
    } else {
      setSizes({
        radiusToCenterOfIcons: RADIUS_TO_CENTER_OF_ICONS.lg,
        iconWrapperWidth: ICON_WRAPPER_WIDTH.lg,
        ringPadding: RING_PADDING.lg,
        logoFontSize: LOGO_FONT_SIZE.lg,
      });
    }
  }, [width]);

  return (
    <div
      style={{
        width:
          sizes.radiusToCenterOfIcons +
          sizes.iconWrapperWidth +
          sizes.ringPadding,
        height:
          sizes.radiusToCenterOfIcons +
          sizes.iconWrapperWidth +
          sizes.ringPadding,
      }}
      className="absolute right-0 top-0 z-0 grid translate-x-1/3 place-content-center rounded-full bg-emerald-900/40 shadow-inner"
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={TRANSITION}
        style={{
          width:
            sizes.radiusToCenterOfIcons -
            sizes.iconWrapperWidth -
            sizes.ringPadding,
          height:
            sizes.radiusToCenterOfIcons -
            sizes.iconWrapperWidth -
            sizes.ringPadding,
        }}
        className="relative grid place-items-center rounded-full shadow"
      >
        {ICON_DATA.map((icon, idx) => {
          const degrees = (360 / ICON_DATA.length) * idx;
          return (
            <motion.div
              key={idx}
              style={{
                marginTop:
                  sizes.radiusToCenterOfIcons *
                  Math.sin(degreesToRadians(degrees)),
                marginLeft:
                  sizes.radiusToCenterOfIcons *
                  Math.cos(degreesToRadians(degrees)),
                width: sizes.iconWrapperWidth,
                height: sizes.iconWrapperWidth,
              }}
              initial={{ rotate: 0 }}
              animate={{ rotate: -360 }}
              transition={TRANSITION}
              className="absolute grid place-content-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-800 text-emerald-50 shadow-lg"
            >
              <icon.Icon
                style={{
                  fontSize: sizes.logoFontSize,
                }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

interface Size {
  width: number | undefined;
  height: number | undefined;
}

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState<Size>({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);

    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

const degreesToRadians = (degrees: number) => {
  return degrees * (Math.PI / 180);
};

const ICON_DATA = [
  {
    Icon: SiGithub,
  },
  {
    Icon: SiTwilio,
  },
  {
    Icon: SiReact,
  },
  {
    Icon: SiZapier,
  },
  {
    Icon: SiAuth0,
  },
  {
    Icon: SiPlanetscale,
  },
  {
    Icon: SiSupabase,
  },
  {
    Icon: SiBuildkite,
  },
];

// Defines the distance from the center of the circle to the center
// of the icons
const RADIUS_TO_CENTER_OF_ICONS = {
  sm: 150,
  md: 225,
  lg: 325,
};
// Defines the width of the icon circles
const ICON_WRAPPER_WIDTH = {
  sm: 40,
  md: 65,
  lg: 80,
};
// Defines the padding between the icon circles and the inner and outer rings
const RING_PADDING = {
  sm: 8,
  md: 12,
  lg: 24,
};
// Defines the font size for logos
const LOGO_FONT_SIZE = {
  sm: 18,
  md: 24,
  lg: 36,
};

const BREAKPOINTS = {
  sm: 480,
  md: 768,
};

const TRANSITION: AnimationProps["transition"] = {
  repeat: Infinity,
  repeatType: "loop",
  duration: 50,
  ease: "linear",
};
