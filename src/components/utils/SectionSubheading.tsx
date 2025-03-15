import React from "react";

export const SectionSubheading = ({
  children,
  persistCenter = false,
}: {
  children: React.ReactNode;
  persistCenter?: boolean;
}) => {
  return (
    <p
      className={`text-center text-base text-gray-800 text-bold md:text-lg ${persistCenter ? "" : "mx-auto max-w-md md:mx-0 md:text-start"}`}
    >
      {children}
    </p>
  );
};
