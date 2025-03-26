import React, { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { GradientHeading } from "./../../ui/GradientHeading";

export const Stats = () => {
  return (
    <div className="relative overflow-hidden border-y bg-beige bg-dot-dot1">
      <div className="relative z-20 mx-auto max-w-3xl px-4 py-12">
      <div className="text-center">
          <GradientHeading >
            Client  <span className="bg-gradient-to-br from-green-300 to-green-700 bg-clip-text text-transparent">
              Impact
            </span>
          </GradientHeading>
        
        </div>
        <h2 className="mx-auto mb-9 text-dark block w-fit bg-gradient-to-br from-zinc-700 to-zinc-900 bg-clip-text text-center text-lg text-transparent">
        Here’s a quick look at our success and the impact we’ve made for our clients over the years.
        </h2>

        <div className="flex flex-col items-center justify-center sm:flex-row">
          <Stat
            num={8}
            suffix="+"
            subheading="Years of experience"
          />
          <div className="h-[1px] w-12 bg-zinc-600 sm:h-12 sm:w-[1px]" />
          <Stat
            num={40}
            suffix="+"
            subheading="Successful projects"
          />
          <div className="h-[1px] w-12 bg-zinc-600 sm:h-12 sm:w-[1px]" />
          <Stat
            num={200}
            suffix="k+"
            subheading="Impressions generated"
          />
        </div>
      </div>

    </div>
  );
};

interface Props {
  num: number;
  suffix: string;
  decimals?: number;
  subheading: string;
}

const Stat = ({ num, suffix, decimals = 0, subheading }: Props) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (!isInView) return;

    animate(0, num, {
      duration: 2.5,
      onUpdate(value) {
        if (!ref.current) return;

        ref.current.textContent = value.toFixed(decimals);
      },
    });
  }, [num, decimals, isInView]);

  return (
    <div className="flex w-72 flex-col items-center py-8 sm:py-0">
      <p className="mb-2 text-center text-7xl font-semibold text-zinc-900 sm:text-6xl">
        <span ref={ref}></span>
        <span className="bg-gradient-to-br from-green-300 to-green-700 bg-clip-text text-transparent">{suffix}</span>
      </p>
      <p className="max-w-48 text-center text-zinc-700">{subheading}</p>
    </div>
  );
};
