"use client"

import React from "react"

import { GradientHeading } from "./../../ui/GradientHeading"
import {LogoCarousel} from "./LogoCarousel"

export function Logos1() {
  return (
    <div className="space-y-8 bg-beige bg-dot-dot1  pb-24">
      <div className="w-full max-w-screen-lg mx-auto flex flex-col items-center space-y-8">
        <div className="text-center">
          <GradientHeading >
            Trusted by the  <span className="bg-gradient-to-br from-green-300 to-green-700 bg-clip-text text-transparent">
              Best
            </span>
          </GradientHeading>
          <a href="https://www.newcult.co" target="_blank">
            <GradientHeading size="xxl" >Join Now</GradientHeading>
          </a>
        </div>

        <LogoCarousel columnCount={3} />
      </div>
    </div>
  )
}
