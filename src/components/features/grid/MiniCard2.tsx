import React from "react";
import { Card } from "../../utils/Card";
import { motion } from "framer-motion";
import { FiCode, FiLayout, FiShoppingBag, FiSmartphone, FiGlobe, FiServer } from "react-icons/fi";
import { SiReact, SiTailwindcss, SiNodedotjs } from "react-icons/si";
import { CornerBlur } from "@/components/utils/CornerBlur";

export const MiniCard2 = () => {
  return (
    <div className="col-span-2 h-[404px] md:h-[434px] md:col-span-1">
       <Card className=" flex flex-col p-6 h-full relative overflow-hidden bg-white/5 backdrop-blur-sm">
      {/* Background code pattern */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="code-pattern text-[8px] font-mono text-green-400 leading-tight overflow-hidden"
          >
            {Array(20).fill(0).map((_, i) => (
              <div key={i} className="whitespace-nowrap">
                {`<div className="${i % 2 ? 'flex items-center' : 'grid grid-cols-12'}">${i % 3 ? '<Component />' : i % 5 ? '{renderContent()}' : '<Layout />'}</div>`}
              </div>
            ))}
          </motion.div>
      </div>
      
      {/* Web Development icon with animated border */}
      <div className="relative mb-4">
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm shadow-md">
          <FiCode className="w-6 h-6 text-green-400" />
        </div>
      </div>
    
      <motion.p 
        className="mb-1.5 text-2xl font-bold text-white"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Web Development
      </motion.p>
      
      <motion.p 
        className="text-gray-200 mb-4"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Modern, responsive solutions built with cutting-edge technologies to bring your vision to life:
      </motion.p>
    
      <ul className="space-y-2 mb-4">
        <motion.li 
          className="flex items-center gap-2 text-gray-100"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
            <FiGlobe className="w-4 h-4 text-green-400" />
          </div>
          <span>Custom Websites</span>
        </motion.li>
        
        <motion.li 
          className="flex items-center gap-2 text-gray-100"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
            <FiShoppingBag className="w-4 h-4 text-emerald-400" />
          </div>
          <span>E-commerce Solutions</span>
        </motion.li>
        
        <motion.li 
          className="flex items-center gap-2 text-gray-100"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
            <FiSmartphone className="w-4 h-4 text-teal-400" />
          </div>
          <span>Responsive Design</span>
        </motion.li>
      </ul>

      {/* Floating tech stack with connecting lines */}
      <div className="relative mt-auto h-24 w-full">
        <motion.div 
          className="absolute bottom-0 right-0 flex space-x-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {/* React */}
          <motion.div
            className="relative"
            whileHover={{ y: -5 }}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-900/50 to-emerald-700/50 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/10">
              <SiReact className="text-cyan-400 w-5 h-5" />
            </div>
            <motion.div 
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 h-8 w-px bg-gradient-to-t from-cyan-400 to-transparent"
              animate={{ height: [6, 10, 6] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          {/* Tailwind */}
          <motion.div
            className="relative"
            whileHover={{ y: -5 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-900/50 to-emerald-700/50 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/10">
              <SiTailwindcss className="text-teal-400 w-5 h-5" />
            </div>
            <motion.div 
              className="absolute -top-10 left-1/2 transform -translate-x-1/2 h-10 w-px bg-gradient-to-t from-teal-400 to-transparent"
              animate={{ height: [8, 12, 8] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
            />
          </motion.div>
          
          {/* Node.js */}
          <motion.div
            className="relative"
            whileHover={{ y: -5 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-900/50 to-emerald-700/50 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/10">
              <SiNodedotjs className="text-green-400 w-5 h-5" />
            </div>
            <motion.div 
              className="absolute -top-6 left-1/2 transform -translate-x-1/2 h-6 w-px bg-gradient-to-t from-green-400 to-transparent"
              animate={{ height: [4, 8, 4] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
            />
          </motion.div>
        </motion.div>
        
        {/* Code snippet floating element */}
        <motion.div
          className="absolute bottom-2 left-0 w-32 h-16 bg-zinc-900/80 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 shadow-lg"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ y: -2 }}
        >
          <div className="h-4 bg-gradient-to-r from-green-900 to-emerald-800 flex items-center px-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
          </div>
          <div className="p-1.5 text-[6px] font-mono text-green-400">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="text-pink-400">function <span className="text-yellow-400">App</span>() &#123;</div>
              <div className="pl-2">return <span className="text-blue-400">&lt;div&gt;</span>...</div>
              <div className="text-blue-400 pl-2">&lt;/div&gt;</div>
              <div>&#125;</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated pulse dots */}
      <div className="absolute top-12 right-6">
        <motion.div 
          className="w-2 h-2 rounded-full bg-green-500"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </div>
      <div className="absolute top-16 right-10">
        <motion.div 
          className="w-1.5 h-1.5 rounded-full bg-emerald-500"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 0.5
          }}
        />
      </div>

      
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