import React from "react";
import { MaxWidthWrapper } from "../utils/MaxWidthWrapper";
import { SplashButton } from "../buttons/SplashButton";
import { FiArrowRight } from "react-icons/fi";
import { GhostButton } from "../buttons/GhostButton";
import { motion } from "framer-motion";
import { GlowingChip } from "../utils/GlowingChip";
import { useRouter } from "next/router";

export const CTA = () => {
  const router = useRouter();
  return (
    <section className="relative overflow-hidden  bg-beige bg-dot-dot1 py-20">
      <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center">
        <motion.div
          initial={{
            y: 25,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.25,
            ease: "easeInOut",
          }}
          className="relative mb-3"
        >
          <GlowingChip>Exciting announcement 🎉</GlowingChip>
        </motion.div>
        <motion.h1
          initial={{
            y: 25,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.25,
            delay: 0.25,
            ease: "easeInOut",
          }}
          className="mb-9 max-w-xl text-center text-3xl font-bold leading-tight text-black sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight"
        >
         What are you waiting for? Give us a Try
        </motion.h1>
        <motion.div
          initial={{
            y: 25,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.25,
            delay: 0.75,
            ease: "easeInOut",
          }}
          className="flex flex-col items-center gap-4 sm:flex-row"
        >
          <SplashButton
            onClick={() => router.push("/signin")}
            className="flex items-center gap-2"
          >
           Contact Us
            <FiArrowRight />
          </SplashButton>
    
        </motion.div>
      </MaxWidthWrapper>
     
    </section>
  );
};
