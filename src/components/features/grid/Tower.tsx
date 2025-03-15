import { SiGithub } from "react-icons/si";
import { CalloutChip } from "../../utils/CalloutChip";
import { Card } from "../../utils/Card";
import { motion } from "framer-motion";
import {
  FiAward,
  FiBell,
  FiGrid,
  FiMail,
  FiSettings,
  FiUser,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";
import { useEffect, useState } from "react";
import { CornerBlur } from "@/components/utils/CornerBlur";
import { PulseLine } from "@/components/utils/PulseLine";
import { Feature1 } from "@/components/utils/feature1";



export const Tower = () => {
  return (
    <div className="col-span-1 h-[1200px] lg:col-span-4 lg:h-[756px]">
      <Card className="flex flex-col p-6 h-full relative overflow-hidden bg-white/5 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
          <motion.svg
            width="100%"
            height="100%"
            viewBox="0 0 400 400"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <path
              d="M200,20 Q400,150 200,280 Q0,400 200,20"
              stroke="url(#grad1)"
              fill="none"
              strokeWidth="1"
            />
            <path
              d="M200,80 Q360,200 200,320 Q40,400 200,80"
              stroke="url(#grad1)"
              fill="none"
              strokeWidth="0.5"
            />
          </motion.svg>
        </div>
        {/* <PulseLine /> */}

    
        {/* Marketing icon with animated border */}
        <div className="relative mb-4">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm shadow-md">
            <FiTrendingUp className="w-6 h-6 text-white" />
          </div>
        </div>

        <h3 className="text-xl font-bold mb-3 text-white">
          Rank up your ROI
        </h3>

        <p className="text-gray-200 mb-6">
          Leverage tools beyond traditional landscape, we offer services like
        </p>

        <ul className="space-y-3 mt-auto">
          <motion.li
            className="flex items-center gap-2 text-gray-100"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiAward className="w-4 h-4 text-green-400" />
            </div>
            <span>UGC Content creation</span>
          </motion.li>

          <motion.li
            className="flex items-center gap-2 text-gray-100"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiGrid className="w-4 h-4 text-emerald-400" />
            </div>
            <span>Meme Marketing</span>
          </motion.li>

          <motion.li
            className="flex items-center gap-2 text-gray-100"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiUser className="w-4 h-4 text-teal-400" />
            </div>
            <span>Influencer Marketing</span>
          </motion.li>
        </ul>
      <div className="absolute bottom-0 right-0">
        <PulseLine />
      </div>
      <div >
      <Feature1 />
      </div>
       <div></div>
        
      </Card>
    </div>
  );
};
