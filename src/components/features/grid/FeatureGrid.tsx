import React from "react";
import { Content } from "./Content";
import { CornerBlur } from "@/components/utils/CornerBlur";
import { CornerGrid } from "@/components/utils/CornerGrid";
import {Logos1 } from "@/components/features/grid/Logos1";

export const FeatureGrid = () => {
  return (
    <div id="features" className="relative overflow-hidden">
      <Content />
      <CornerBlur />
      <CornerGrid />
      <Logos1 />
    </div>
  );
};
