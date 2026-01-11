import React from "react";
import { CornerGrid } from "../utils/CornerGrid";
import { NavLogo } from "../navbar/NavLogo";
import Link from "next/link";
import { BubbleButton } from "../buttons/BubbleButton";
import { SiGithub, SiX } from "react-icons/si";
import { SplashButton } from "../buttons/SplashButton";
import { FiArrowLeft } from "react-icons/fi";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { MediaModal } from "../ui/modal";
import { Footer } from "@/components/footer/Footer";

export const Portfolio1 = () => {
  const router = useRouter();

  return (
    <div >
   
      {/* Hero text */}
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-8 pb-12">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
          A full-service approach: from Brand Positioning to  Video Production for{' '}
          <span className="bg-gradient-to-br from-green-300 to-green-700 bg-clip-text text-transparent">
             Kreeda Kshetra
            </span>
        </h1>
      </div>

      {/* Image section */}
      <div className="bg-beige bg-dot-dot1 px-4 md:px-8 lg:px-12 w-full">
      <div className="h-[400px] md:h-[500px] lg:h-[600px] max-w-6xl mx-auto py-10">
          <MediaModal
            imgSrc={
              'https://images.unsplash.com/photo-1726824766931-4bd8b59af37c?q=80&w=1000&auto=format&fit=cropD'
            }
          />
        </div>

        <section className="container mx-auto  px-10 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-lg text-black mb-4">Understanding Hacien Tequila</h3>
              <p className="text-xl text-gray-900 mb-6">
                Hacien Tequila is a premium tequila brand that combines bold design with smooth, high-quality spirits.
                Phunk partnered with Hacien to deliver a visually engaging and technically sound digital experience,
                handling packaging, 3D models, and digital design assets to strengthen their brand identity.
              </p>

              <Link
                href="#"
                className="inline-flex text-gray-900 items-center px-4 py-2 border border-gray-600 rounded-full text-sm hover:bg-green-400  transition"
              >
                Visit the site
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            <div>
              <div className="mb-6">
                <h3 className="text-lg text-black mb-2">Client</h3>
                <p className="text-xl text-gray-900 ">Hacien Tequila</p>
              </div>
              <div className="mb-6">
                <h3 className="text-lg text-black mb-2">Location</h3>
                <p className="text-xl text-gray-900 ">Hacien Tequila</p>
              </div>

             
            </div>
          </div>
        </section>
        

       {/* Grid Gallery Section */}
       <div className="max-w-6xl mx-auto px-4 py-16">
               <div className="grid grid-cols-2 gap-4 md:gap-6">
                 {/* First row - 2 elements */}
                 <div className="h-[200px] md:h-[300px]">
                   <MediaModal
                     imgSrc={
                       'https://images.unsplash.com/photo-1726824766931-4bd8b59af37c?q=80&w=1000&auto=format&fit=cropD'
                     }
                   />
                 </div>
                 <div className="h-[200px] md:h-[300px]">
                   <MediaModal
                     imgSrc={
                       'https://images.unsplash.com/photo-1726824766931-4bd8b59af37c?q=80&w=1000&auto=format&fit=cropD'
                     }
                   />
                 </div>
                 
                 {/* Second row - 1 element full width */}
                 <div className="col-span-2 h-[250px] md:h-[400px] my-4 md:my-6">
                   <MediaModal
                     imgSrc={
                       'https://images.unsplash.com/photo-1726824766931-4bd8b59af37c?q=80&w=1000&auto=format&fit=cropD'
                     }
                   />
                 </div>
                 
              
               </div>
             </div>
        
        {/* Testimonial Section */}
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="space-y-4">
            <p className="text-3xl md:text-4xl text-black lg:text-5xl font-medium leading-tight">
              "We started with a basic site that lacked e-commerce.{" "}
              <span className="text-gray-400">
                Kreeda helped us choose the right platform, nailed the design, and added the features we needed. SEO was considered from day one, and the site is easy to manage. We're really happy with the results and highly recommend Kreeda!"
              </span>
            </p>
            <div className="pt-8">
              <p className="text-xl text-gray-600">Seb Francis - Director and Co-Founder</p>
            </div>
          </div>
        </div>
        <div className="h-[400px] md:h-[500px] lg:h-[600px] max-w-6xl mx-auto py-10">
          <MediaModal
            imgSrc={
              'https://images.unsplash.com/photo-1726824766931-4bd8b59af37c?q=80&w=1000&auto=format&fit=cropD'
            }
          />
        </div>


        
        {/* Stats and Description Section */}
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left column - Title */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black">
                Packaging design and 3D modeling
              </h2>
            </div>
            
            {/* Right column - Description */}
            <div>
              <p className="text-lg text-gray-800 mb-12">
                We developed premium packaging for Kreeda that reflected the brand's bold identity. 
                The 3D models of the products were used in marketing materials, allowing for high-quality 
                product visuals across all channels, maintaining a consistent and polished appearance.
              </p>
              
              {/* Stats row */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-5xl md:text-6xl font-bold text-black">695%</p>
                  <p className="text-lg text-gray-600 mt-2">Increased organic traffic</p>
                </div>
                <div>
                  <p className="text-5xl md:text-6xl font-bold text-black">4.7s</p>
                  <p className="text-lg text-gray-600 mt-2">Improved site speed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      

      


        

      </div>
      <Footer />
    </div>
   
  );
};


