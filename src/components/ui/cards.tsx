'use client';
// StackingCardsComponent.tsx
import { useTransform, motion, useScroll, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { SectionHeadingSpacing} from '../utils/SectionHeadingSpacing';
import { SectionHeading} from '../utils/SectionHeading';
import { SectionSubheading } from '../utils/SectionSubheading';


const projects = [
  {
    title: "Kreeda Ksetra",
    description: "BOXiQ Performance Center in Dubai is a globally recognised boxing gym — hosting icons like Tyson Fury and Oleksandr Usyk. Working with Phunk, they now have a high-quality digital presence to match the prestige of their brand.",
    src: '/portfolio/1.jpg',
    link: "#",
    color: "#000000",
    categories: ["Website Development", "Branding","Social Media Marketing" ,"Marketing Campgain"]
  },
    {
        title: "Forum",
        description: "BOXiQ Performance Center in Dubai is a globally recognised boxing gym — hosting icons like Tyson Fury and Oleksandr Usyk. Working with Phunk, they now have a high-quality digital presence to match the prestige of their brand.",
        src: '/portfolio/2.jpeg',
        link: 'https://images.unsplash.com/photo-1605106250963-ffda6d2a4b32?w=500&auto=format&fit=crop&q=60',
       color: '#8f89ff',
        categories: ["Digital Marketing"]
      },
        {
            title: "Marque One Garage",
            description: "BOXiQ Performance Center in Dubai is a globally recognised boxing gym — hosting icons like Tyson Fury and Oleksandr Usyk. Working with Phunk, they now have a high-quality digital presence to match the prestige of their brand.",
            src: '/portfolio/3.jpg',
            link: 'https://images.unsplash.com/photo-1605106901227-991bd663255c?w=500&auto=format&fit=crop',
 color: '#13006c',
            categories: ["Videography and Photography","Marketing", ]
          },
          {
            title: "LameHow",
            description: "BOXiQ Performance Center in Dubai is a globally recognised boxing gym — hosting icons like Tyson Fury and Oleksandr Usyk. Working with Phunk, they now have a high-quality digital presence to match the prestige of their brand.",
            src: '/portfolio/4.jpg',
link: 'https://images.unsplash.com/photo-1605106715994-18d3fecffb98?w=500&auto=format&fit=crop&q=60',
color: '#ed649e',
 categories: ["UGC Content", "Social Media Campgain", "Graphic Design"]
},

            {
                title: "Splash Studios",
                description: "BOXiQ Performance Center in Dubai is a globally recognised boxing gym — hosting icons like Tyson Fury and Oleksandr Usyk. Working with Phunk, they now have a high-quality digital presence to match the prestige of their brand.",
                src: '/portfolio/5.jpg',
                   link: 'https://images.unsplash.com/photo-1605106901227-991bd663255c?w=500&auto=format&fit=crop',
                   color: '#fd521a',
                categories: ["Website Development", "UI/UX Design", "SEO"]
              },
          
        
    
    


//   {
//     title: 'Zissou',
//     description:
//       'Though he views photography as a medium for storytelling, Zissous images dont insist on a narrative. Both crisp and ethereal.',
//     src: 'water.jpg',
//     link: 'https://images.unsplash.com/photo-1605106901227-991bd663255c?w=500&auto=format&fit=crop',
//     color: '#13006c',
//   },
//   {
//     title: 'Mathias Svold and Ulrik Hasemann',
//     description:
//       'The coastlines of Denmark are documented in tonal colors in a pensive new series by Danish photographers Ulrik Hasemann and Mathias Svold; an ongoing project investigating how humans interact with and disrupt the Danish coast.',
//     src: 'house.jpg',
//     link: 'https://images.unsplash.com/photo-1605106715994-18d3fecffb98?w=500&auto=format&fit=crop&q=60',
//     color: '#ed649e',
//   },
//   {
//     title: 'Mark Rammers',
//     description:
//       'Dutch photographer Mark Rammers has shared with IGNANT the first chapter of his latest photographic project, all over again—captured while in residency at Hektor, an old farm in Los Valles, Lanzarote.',
//     src: 'cactus.jpg',
//     link: 'https://images.unsplash.com/photo-1506792006437-256b665541e2?w=500&auto=format&fit=crop',
//     color: '#fd521a',
//   },
];

// Card component
interface CardProps {
    i: number;
    title: string;
    description: string;
    src: string;
    url: string;
    color: string;
    progress: MotionValue<number>;
    range: number[];
    targetScale: number;
    categories?: string[]; // Array of category strings
  }

  const Card: React.FC<CardProps> = ({
    i,
    title,
    description,
    src,
    url,
    color,
    progress,
    range,
    targetScale,
    categories,
  }) => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ['start end', 'start start'],
    });
  
    const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
    const scale = useTransform(progress, range, [1, targetScale]);
  
    return (
      <div
        ref={container}
        className='h-screen flex items-center justify-center sticky top-0'
      >
        <motion.div
          style={{
            backgroundColor: color,
            scale,
            top: `calc(-5vh + ${i * 25}px)`,
          }}
          className="flex flex-col md:flex-row-reverse relative -top-[25%] h-auto md:h-[450px] w-[90%] md:w-[70%] rounded-md p-4 md:p-10 origin-top"
        >
          {/* Image section - top on mobile, left side on desktop */}
          <div className="relative w-full md:w-[50%] h-[200px] md:h-full rounded-lg overflow-hidden mb-4 md:mb-0">
            <motion.div
              className="w-full h-full"
              style={{ scale: imageScale }}
            >
              <Image 
                fill 
                src={src} 
                alt={title} 
                className="object-cover"
              />
            </motion.div>
          </div>
  
          {/* Content section - bottom on mobile, right side on desktop */}
          <div className="w-full md:w-[50%] pr-0 md:pr-16 flex flex-col justify-center text-white">
            {/* Categories */}
            {categories && categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((category, index) => (
                  <span 
                    key={index} 
                    className="text-xs md:text-sm border border-white rounded-full px-2 md:px-4 py-1"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}
            
            {/* Title */}
            <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-6">{title}</h2>
            
            {/* Description - truncated on mobile */}
            <p className="text-sm md:text-base mb-4 md:mb-8 line-clamp-3 md:line-clamp-none">
              {description}
            </p>
            
            {/* See full case study link */}
            <a 
              href="#"
              className="flex items-center gap-2 underline cursor-pointer text-sm md:text-base"
            >
              See full case study
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="md:w-[18px] md:h-[18px]"
              >
                <path
                  d="M16.004 9.414L7.397 18.021L5.983 16.607L14.589 8H7.004V6H18.004V17H16.004V9.414Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    );
  };


// ... (keeping your projects array and Card component unchanged)

const StackingCardsComponent = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={container} className="w-full">
      <section className='text-black pt-20 pb-10 w-full grid place-content-center  items-start px-20 bg-transparent'>
        <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

        <SectionHeading>
          Dive into the <span></span>
          <span className="bg-gradient-to-br from-green-300 to-green-700 bg-clip-text text-transparent">
            Work 
          </span>
          👇
        </SectionHeading>
       
        <SectionSubheading>
          As creatives ourselves, we know that what you really want to see is the work we've actually put live. Here's a showcase of some of our recent projects, across a range of sectors.
        </SectionSubheading>
      </section>

      <section className='text-white w-full bg-transparent'>
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - i) * 0.05;
          return (
            <Card
              key={`p_${i}`}
              i={i}
              url={project?.link}
              src={project?.src}
              title={project?.title}
              color={project?.color}
              description={project?.description}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
              categories={project?.categories}
            />
          );
        })}
      </section>

    
    </div>
  );
};

export default StackingCardsComponent;
