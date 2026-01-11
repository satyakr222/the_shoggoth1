import React from "react";
import { Card } from "../../utils/Card";
import { CalloutChip } from "../../utils/CalloutChip";
import { motion } from "framer-motion";
import { FiLink, FiPlay, FiVideo, FiCamera, FiFilm } from "react-icons/fi";
import { BubbleButton } from "@/components/buttons/BubbleButton";
import { useRouter } from 'next/router';

export const MiniCard1 = () => {
  const router = useRouter();
  return (
     <div className="col-span-2 h-[380px] md:h-[434px] md:col-span-1">
      <Card className=" flex flex-col p-6 h-full relative overflow-hidden bg-white/5 backdrop-blur-sm">
      {/* Background video-related SVG animation */}
      <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none overflow-hidden">
        <motion.svg
          width="180"
          height="180"
          viewBox="0 0 100 100"
          initial={{ scale: 0.8, rotate: 0 }}
          animate={{ scale: 1, rotate: 10 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <circle cx="50" cy="50" r="40" fill="none" stroke="#10B981" strokeWidth="0.5" />
          <polygon points="40,30 70,50 40,70" fill="#10B981" />
        </motion.svg>
      </div>

      <CalloutChip>Video Services</CalloutChip>
      
      <div className="relative mb-4">
        <motion.div
          className="w-12 h-12 flex items-center justify-center rounded-full bg-green-500 shadow-lg"
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(16, 185, 129, 0.2)",
              "0 0 0 10px rgba(16, 185, 129, 0)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiVideo className="w-6 h-6 text-white" />
        </motion.div>
      </div>

      <h3 className="text-xl font-bold mb-3 text-white">
        Video Production
      </h3>
      
      <p className="text-gray-200 mb-4">
        Our deep expertise in video Production lets us craft content for all your needs
      </p>
      
      {/* Video production services with animated icons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <motion.div 
          className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white flex items-center gap-1.5 shadow-sm"
          whileHover={{ y: -2 }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <FiFilm className="w-3 h-3 text-green-400" />
          <span>Corporate</span>
        </motion.div>
        
        <motion.div 
          className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white flex items-center gap-1.5 shadow-sm"
          whileHover={{ y: -2 }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <FiPlay className="w-3 h-3 text-emerald-400" />
          <span>Animated</span>
        </motion.div>
        
        <motion.div 
          className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white flex items-center gap-1.5 shadow-sm"
          whileHover={{ y: -2 }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <FiCamera className="w-3 h-3 text-teal-400" />
          <span>Photoshoots</span>
        </motion.div>
      </div>
      
      <motion.div 
        className="mt-auto"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <BubbleButton 
          onClick={() => router.push('/signin')}
          className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center"
        >
          Contact Now
        </BubbleButton>
      </motion.div>
      
      <Ping />
    </Card>
     </div>
    
 
  );
};

const LOOP_DURATION = 6;

const Ping = () => {
  return (
    <div className="absolute bottom-3 right-3 w-16 h-16 flex items-center justify-center">
      <div className="relative">
        <motion.div
          className="absolute inset-0 rounded-full bg-emerald-500/20"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0, 0.2]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="w-2 h-2 rounded-full bg-emerald-600"
          animate={{
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
};

const Band = ({ delay }: { delay: number }) => {
  return (
    <motion.div
      className="absolute h-0.5 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
      style={{ width: "100%", left: 0 }}
      initial={{ top: -10, opacity: 0 }}
      animate={{
        top: ["0%", "100%"],
        opacity: [0, 1, 0]
      }}
      transition={{
        duration: LOOP_DURATION,
        repeat: Infinity,
        delay: delay,
        ease: "linear"
      }}
    />
  );
};