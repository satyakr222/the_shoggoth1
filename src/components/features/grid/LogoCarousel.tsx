"use client"

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type SVGProps,
} from "react"
import { AnimatePresence, motion } from "motion/react";
import Image from 'next/image';
import svg1 from "./../../../../public/Logos/1.svg";
import svg2 from "./../../../../public/Logos/2.svg";
import svg3 from "./../../../../public/Logos/3.svg";
import svg4 from "./../../../../public/Logos/4.svg";
import svg5 from "./../../../../public/Logos/5.svg";
import svg6 from "./../../../../public/Logos/6.svg";
import svg7 from "./../../../../public/Logos/7.svg";
import svg8 from "./../../../../public/Logos/8.svg";
import svg9 from "./../../../../public/Logos/9.svg";
import svg10 from "./../../../../public/Logos/10.svg";


// Define the structure for our logo objects
interface Logo {
  name: string
  id: number
  img: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

// Utility function to randomly shuffle an array
// This is used to mix up the order of logos for a more dynamic display
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Utility function to distribute logos across multiple columns
// This ensures each column has a balanced number of logos
const distributeLogos = (allLogos: Logo[], columnCount: number): Logo[][] => {
  const shuffled = shuffleArray(allLogos)
  const columns: Logo[][] = Array.from({ length: columnCount }, () => [])

  // Distribute logos evenly across columns
  shuffled.forEach((logo, index) => {
    columns[index % columnCount].push(logo)
  })

  // Ensure all columns have the same number of logos by filling shorter columns
  const maxLength = Math.max(...columns.map((col) => col.length))
  columns.forEach((col) => {
    while (col.length < maxLength) {
      col.push(shuffled[Math.floor(Math.random() * shuffled.length)])
    }
  })

  return columns
}

// Props for the LogoColumn component
interface LogoColumnProps {
  logos: Logo[]
  index: number
  currentTime: number
}

// LogoColumn component: Displays a single column of animated logos
const LogoColumn: React.FC<LogoColumnProps> = React.memo(
  ({ logos, index, currentTime }) => {
    const cycleInterval = 2000 // Time each logo is displayed (in milliseconds)
    const columnDelay = index * 200 // Stagger the start of each column's animation
    // Calculate which logo should be displayed based on the current time
    const adjustedTime =
      (currentTime + columnDelay) % (cycleInterval * logos.length)
    const currentIndex = Math.floor(adjustedTime / cycleInterval)

    // Memoize the current logo to prevent unnecessary re-renders
    const CurrentLogo = useMemo(
      () => logos[currentIndex].img,
      [logos, currentIndex]
    )

    return (
      // Framer Motion component for the column container
      <motion.div
        className="w-28 h-24 4 md:w-52 md:h-40 overflow-hidden relative flex items-center justify-center"
        initial={{ opacity: 0, y: 50 }} // Start invisible and below final position
        animate={{ opacity: 1, y: 0 }} // Animate to full opacity and final position
        transition={{
          delay: index * 0.1, // Stagger the animation of each column
          duration: 0.5,
          ease: "easeOut",
        }}
      >
        {/* AnimatePresence enables animation of components that are removed from the DOM */}
        <AnimatePresence mode="wait">
          {/* Framer Motion component for each logo */}
          <motion.div
            key={`${logos[currentIndex].id}-${currentIndex}`}
            className="absolute inset-0 flex items-center justify-center p-4"
            // Animation for when the logo enters
            initial={{ y: "10%", opacity: 0, filter: "blur(8px)" }}
            // Animation for when the logo is displayed
            animate={{
              y: "0%",
              opacity: 1,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 1,
                bounce: 0.2,
                duration: 0.5,
              },
            }}
            // Animation for when the logo exits
            exit={{
              y: "-20%",
              opacity: 0,
              filter: "blur(6px)",
              transition: {
                type: "tween",
                ease: "easeIn",
                duration: 0.3,
              },
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <CurrentLogo className="w-auto h-auto max-w-[90%] max-h-[90%] object-contain" />
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    )
  }
)

// Main LogoCarousel component
function LogoCarousel({ columnCount = 2 }: { columnCount?: number }) {
  const [logoSets, setLogoSets] = useState<Logo[][]>([])
  const [currentTime, setCurrentTime] = useState(0)

  // Memoize the array of logos to prevent unnecessary re-renders
  const allLogos: Logo[] = useMemo(
    () => [
      { name: "Apple", id: 1, img: AppleIcon },
      { name: "CEO Supabase", id: 2, img: SupabaseIcon },
      { name: "Vercel", id: 3, img: VercelIcon },

      { name: "Ally", id: 5, img: AllyLogo },
      { name: "Pierre", id: 6, img: PierreIcon },
      { name: "BMW", id: 7, img: BMWIcon },
      { name: "Claude", id: 8, img: ClaudeAIIcon },
 
      { name: "Upstash", id: 11, img: UpstashIcon },
      { name: "Typescript", id: 12, img: TypeScriptIcon },
      { name: "Stripe", id: 13, img: StripeIcon },
      { name: "OpenAI", id: 14, img: OpenAIIconBlack },
    ],
    []
  )

  // Distribute logos across columns when the component mounts
  useEffect(() => {
    const distributedLogos = distributeLogos(allLogos, columnCount)
    setLogoSets(distributedLogos)
  }, [allLogos])

  // Function to update the current time (used for logo cycling)
  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 100)
  }, [])

  // Set up an interval to update the time every 100ms
  useEffect(() => {
    const intervalId = setInterval(updateTime, 100)
    return () => clearInterval(intervalId)
  }, [updateTime])

  // Render the logo columns
  return (
    <div className="flex items-center justify-center gap-4 md:gap-6 px-2">
      {logoSets.map((logos, index) => (
        <LogoColumn
          key={index}
          logos={logos}
          index={index}
          currentTime={currentTime}
        />
      ))}
    </div>
  )
}

function AppleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg1}
        alt="Apple"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

function PierreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg2}
        alt="Pierre"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

function BMWIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg3}
        alt="BMW"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

function AllyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg4}
        alt="Ally"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

function VercelIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg5}
        alt="Vercel"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

const StripeIcon = (props: SVGProps<SVGSVGElement>) => (
  <div className="flex items-center justify-center w-full h-full">
    <Image
      priority
      src={svg6}
      alt="Stripe"
      style={{ objectFit: "contain", width: "100%", height: "auto" }}
    />
  </div>
)

const TypeScriptIcon = (props: SVGProps<SVGSVGElement>) => (
  <div className="flex items-center justify-center w-full h-full">
    <Image
      priority
      src={svg7}
      alt="TypeScript"
      style={{ objectFit: "contain", width: "100%", height: "auto" }}
    />
  </div>
)

const ClaudeAIIcon = (props: SVGProps<SVGSVGElement>) => (
  <div className="flex items-center justify-center w-full h-full">
    <Image
      priority
      src={svg8}
      alt="Claude AI"
      style={{ objectFit: "contain", width: "100%", height: "auto" }}
    />
  </div>
)

function SupabaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg9}
        alt="Supabase"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}



function OpenAIIconBlack(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg10}
        alt="OpenAI"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}

function UpstashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <Image
        priority
        src={svg1}
        alt="Upstash"
        style={{ objectFit: "contain", width: "100%", height: "auto" }}
      />
    </div>
  )
}


export { LogoCarousel }

