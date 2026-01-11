import React from "react";
import { SplashButton } from "../buttons/SplashButton";
import { GhostButton } from "../buttons/GhostButton";
import { useRouter } from "next/router";

export const NavCTAs = () => {
  const router = useRouter();
  return (
    <div className="flex items-center gap-2">
      <SplashButton
        onClick={() => router.push("/contact")}
        className="px-4 py-1 text-base text-zinc-100 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700"
      
      >
        Contact Us
      </SplashButton>
    </div>
  );
};
