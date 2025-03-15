import React, { useState, useEffect, useRef } from 'react';
import { Highlight } from './hero-highlight';

interface CardType {
  bgColor: string;
  title: string;
  subtitle: string;
  text: string;
}

const DesignSubscriptionSection: React.FC = () => {
  // State for animation of service tags in the Request section
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // State for the card carousel in the Receive section
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  
  const cards: CardType[] = [
    {
      bgColor: "bg-green-400",
      title: "Empowering",
      subtitle: "STARTUPS",
      text: "to be your partner"
    },
    {
      bgColor: "bg-white",
      title: "We help beauty",
      subtitle: "BRANDS",
      text: "stand out"
    },
    {
      bgColor: "bg-pink-400",
      title: "Self-care",
      subtitle: "TEMPLATES",
      text: "for business"
    }
  ];
  
  // Service tags for the Request section
  const serviceTags: string[] = [
    "Presentations", "Logos", "Social Media", "Email", 
    "Packaging", "Landing pages", "Display ads", "User interface"
  ];
  
  // Infinite scrolling animation for the service tags
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    
    const scrollSpeed = 1;
    let scrollPosition = 0;
    let animationFrameId: number;
    
    const scroll = () => {
      scrollPosition += scrollSpeed;
      
      // Reset position when we've scrolled the width of a duplicated item
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(scroll);
    };
    
    animationFrameId = requestAnimationFrame(scroll);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  // Function to handle card flipping
  const flipToNextCard = (): void => {
    if (!isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentCardIndex((prevIndex) => (prevIndex + 1) % cards.length);
        setTimeout(() => {
          setIsFlipping(false);
        }, 250);
      }, 250);
    }
  };

  return (
    <div className="w-full ">
      <div className="max-w-7xl mx-auto px-3 py-10 mt-7 md:mt-10">
        {/* Main Heading */}
       

      
        
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Subscribe Box */}
          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-stone-800 to-stone-950 p-8 text-white h-full flex flex-col">
            <div className="flex-grow mb-6 flex items-center justify-center">
              <div 
                className="relative cursor-pointer" 
                onClick={flipToNextCard}
                style={{ perspective: "1000px" }}
              >
                {/* Main visible card */}
                <div 
                  className={`relative w-40 h-48 rounded-2xl shadow-lg transition-all duration-500 ${
                    isFlipping ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{ 
                    transform: isFlipping ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    transformStyle: 'preserve-3d' 
                  }}
                >
                  <div className={`absolute inset-0 ${cards[currentCardIndex].bgColor} rounded-2xl p-3`}>
                    <div className="text-sm text-black font-medium">
                      {cards[currentCardIndex].title}
                      <br />
                      <strong>{cards[currentCardIndex].subtitle}</strong>
                      <br />
                      {cards[currentCardIndex].text}
                    </div>
                  </div>
                </div>
                
                {/* Background cards for effect */}
                <div className="absolute -top-4 -left-4 bg-pink-400 rounded-2xl w-40 h-48 transform -rotate-6 shadow-lg z-0"></div>
                <div className="absolute -bottom-8 -right-4 bg-zinc-900 rounded-2xl w-40 h-48 transform rotate-3 shadow-lg z-0"></div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Unorthodox ideas</h2>
              <p className="text-lg">
                Go beyond the ordinary with our beyond normal ideas.
              </p>
              <div className="mt-2 text-sm opacity-75">Click on the cards to see more examples</div>
            </div>
          </div>
        
          
          {/* Request Box with Infinite Scrolling */}
          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-600 p-8 text-white h-full flex flex-col">
            <div className="flex-grow mb-6 flex items-center justify-center overflow-hidden">
              <div className="relative w-full">
                {/* Container for scrolling content */}
                <div 
                  ref={scrollContainerRef}
                  className="flex whitespace-nowrap overflow-x-hidden py-4 px-2 w-full"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {/* First copy of the tags for infinite scroll */}
                  <div className="flex flex-nowrap gap-2 animate-scroll">
                    {serviceTags.map((tag, index) => (
                      <span 
                        key={`tag1-${index}`} 
                        className="bg-white/20 px-4 py-2 rounded-full inline-block whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {/* Duplicate of tags to create seamless loop */}
                  <div className="flex flex-nowrap gap-2 animate-scroll">
                    {serviceTags.map((tag, index) => (
                      <span 
                        key={`tag2-${index}`} 
                        className="bg-white/20 px-4 py-2 rounded-full inline-block whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="bg-zinc-800 w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-3xl">😃</span>
                  </div>
                </div>
                {/* Gradient fades on sides to create smooth scroll effect */}
                <div className="absolute top-0 left-0 h-full w-16 bg-gradient-to-r from-blue-600 to-transparent z-10"></div>
                <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-l from-indigo-600 to-transparent z-10"></div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Flexible options</h2>
              <p className="text-lg">
                Request whatever you'd like, from websites to marketing videos.
              </p>
            </div>
          </div>
          
          {/* Receive Box with Interactive Card Flipping */}
          <div className="rounded-3xl overflow-hidden bg-white shadow-md p-8 h-full flex flex-col">
  <div className="flex-grow mb-6 flex items-center justify-center">
    <div className="relative w-full max-w-xs">
      {/* Pricing card with better contrast */}
      <div className="relative z-10 bg-green-600 rounded-xl p-6 text-white border border-green-700 shadow-xl">
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-green-500/30 rounded-full blur-xl"></div>
        <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-emerald-600/30 rounded-full blur-lg"></div>
        
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <svg className="w-6 h-6 mr-2 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Clear Pricing Structure
        </h3>
        
        {/* Price comparison bars */}
        <div className="space-y-3 mb-4">
          <div className="relative pt-1">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold inline-block text-green-100">
                Standard Rate
              </div>
              <div className="text-xs font-semibold inline-block text-green-100">
                $6,000
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-1 text-xs flex rounded bg-green-800/50">
              <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-300"></div>
            </div>
          </div>
          
          <div className="relative pt-1">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold inline-block text-white">
                Our Price
              </div>
              <div className="text-xs font-semibold inline-block text-white">
                $4,995
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-1 text-xs flex rounded bg-green-800/50">
              <div style={{ width: "83%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-300"></div>
            </div>
          </div>
        </div>
        
        {/* Key benefits */}
        <div className="space-y-2">
          <div className="flex items-start">
            <svg className="w-4 h-4 text-green-200 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm">No hidden fees or charges</span>
          </div>
          <div className="flex items-start">
            <svg className="w-4 h-4 text-green-200 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm">Pay only for completed work</span>
          </div>
          <div className="flex items-start">
            <svg className="w-4 h-4 text-green-200 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm">Flexible payment options</span>
          </div>
        </div>
        
        <button className="mt-5 w-full py-2 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          Get Started
        </button>
      </div>
      
      {/* Decorative elements with adjusted opacity for better visibility */}
      <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 h-8 bg-green-600 rounded-full opacity-40 blur-sm"></div>
      <div className="absolute bottom-10 -left-6 w-12 h-12 bg-emerald-700 rounded-full opacity-30 blur-sm"></div>
    </div>
  </div>
  <div>
    <h2 className="text-3xl font-bold mb-2 text-gray-800">Transparent Pricing</h2>
    <p className="text-lg text-gray-700">
      Pay only for the actual work done, nothing more than that!
    </p>
  </div>
</div>
          
        </div>
        
        {/* Logos */}
        
      </div>
    </div>
  );
};

export default DesignSubscriptionSection;

<div className="flex-grow mb-6 flex items-center justify-center">
              <div className="relative w-full max-w-xs">
                {/* Transparent pricing illustration */}
                <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white border border-white/20 shadow-xl">
                  <div className="absolute -top-10 -right-10 w-20 h-20 bg-green-400/30 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-emerald-500/30 rounded-full blur-lg"></div>
                  
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Clear Pricing Structure
                  </h3>
                  
                  {/* Price comparison bars */}
                  <div className="space-y-3 mb-4">
                    <div className="relative pt-1">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-semibold inline-block text-green-200">
                          Standard Rate
                        </div>
                        <div className="text-xs font-semibold inline-block text-green-200">
                          $6,000
                        </div>
                      </div>
                      <div className="overflow-hidden h-2 mb-1 text-xs flex rounded bg-white/10">
                        <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"></div>
                      </div>
                    </div>
                    
                    <div className="relative pt-1">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-semibold inline-block text-white">
                          Our Price
                        </div>
                        <div className="text-xs font-semibold inline-block text-white">
                          $4,995
                        </div>
                      </div>
                      <div className="overflow-hidden h-2 mb-1 text-xs flex rounded bg-white/10">
                        <div style={{ width: "83%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-400"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Key benefits */}
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <svg className="w-4 h-4 text-green-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">No hidden fees or charges</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-4 h-4 text-green-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">Pay only for completed work</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-4 h-4 text-green-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">Flexible payment options</span>
                    </div>
                  </div>
                  
                  <button className="mt-5 w-full py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    Get Started
                  </button>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 h-8 bg-green-400 rounded-full opacity-70 blur-sm"></div>
                <div className="absolute bottom-10 -left-6 w-12 h-12 bg-emerald-500 rounded-full opacity-50 blur-sm"></div>
              </div>
            </div>