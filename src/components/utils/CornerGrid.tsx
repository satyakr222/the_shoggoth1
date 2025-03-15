import React from "react";

export const CornerGrid = () => {
  return (
    <div className="absolute right-0 top-0 z-0 size-[50vw] ">
      <div
        style={{
          backgroundImage:
            "radial-gradient(100% 100% at 100% 0%, rgba(159,214,184,0.7),rgba(159,214,184,0))",
        }}
        className="absolute inset-0"
      />
    </div>
  );
};
