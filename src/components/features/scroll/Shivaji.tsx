"use client";
import React from "react";
import { ContainerScroll } from "./../../../components/ui/container-scroll-animation";
import Image from "next/image";
import img from "./../../../../public/gif/2.gif";
import { Highlight } from "@/components/ui/hero-highlight";
import DesignSubscriptionSection from "@/components/ui/Designsub";

export function Shivaji() {
  return (
    <div className="flex flex-col overflow-hidden bg-beige bg-dot-dot1">
  
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-3xl font-semibold text-black dark:text-white">
              Enter The  <br />
              <span className="text-3xl md:text-[5rem] font-bold mt-1 leading-none">
                SuperStar Spell
              </span>
            </h1>
          </>
        }
      >
        <Image
          src={img}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-center"
          style={{ objectPosition: "center center" }}
          draggable={false}
        />
      </ContainerScroll>
      <div className="text-center ">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-black">
            Finding the Right Medium <span className="italic font-light">doesn't</span>
            <br />have be Hard
          </h1>
          <Highlight>
            We Are here to Make it Easy for you
          </Highlight>
       
        </div>
      <DesignSubscriptionSection />

      
      
    </div>
  );
}
