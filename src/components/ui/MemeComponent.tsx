import React from 'react';
import Image from 'next/image';
import img from './../../../public/gif/1.gif';

const MemeComponent = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full bg-beige  bg-dot-black/[0.2] text-black p-6 gap-8">
      {/* Text Section */}
      

      {/* Image Section */}
      <div className="flex-1 relative h-[300px] w-full md:w-[500px]">
        <Image 
          src={img}
          alt="Meme image"
          fill
          className="object-cover rounded-lg"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-20deg); }
          75% { transform: rotate(20deg); }
        }
        .animate-wave {
          animation: wave 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default MemeComponent;