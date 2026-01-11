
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

import { PulseLine } from "@/components/utils/PulseLine";
import { Feature1 } from "@/components/utils/feature1";



export const Tower = () => {
  return (
    <div className="col-span-1  lg:col-span-4 h-auto min-h-[300px] lg:h-[756px]">
      <Card className="flex flex-col p-4 sm:p-6 h-full relative overflow-hidden bg-white/5 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
          {/* SVG animation remains unchanged */}
        </div>

        {/* Marketing icon with animated border */}
        <div className="relative mb-3 sm:mb-4">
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
          <div className="relative z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm shadow-md">
            <FiTrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white">
          Rank up your ROI
        </h3>

        <p className="text-sm sm:text-base text-gray-200 mb-4 sm:mb-6">
          Leverage tools beyond traditional landscape, we offer services like
        </p>

        <ul className="space-y-2 sm:space-y-3 mt-2 sm:mt-auto">
          <motion.li
            className="flex items-center gap-2 text-gray-100 text-sm sm:text-base"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiAward className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" />
            </div>
            <span>UGC Content creation</span>
          </motion.li>

          <motion.li
            className="flex items-center gap-2 text-gray-100 text-sm sm:text-base"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
            </div>
            <span>Meme Marketing</span>
          </motion.li>

          <motion.li
            className="flex items-center gap-2 text-gray-100 text-sm sm:text-base"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 backdrop-blur-sm">
              <FiUser className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-400" />
            </div>
            <span>Influencer Marketing</span>
          </motion.li>
        </ul>

        <div className="absolute bottom-0 right-0">
          <PulseLine />
        </div>
        <div className="hidden lg:block mt-4 sm:mt-6">
          <Feature1 />
        </div>
      </Card>
    </div>
  );
};