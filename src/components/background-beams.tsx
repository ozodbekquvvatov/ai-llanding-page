"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

export const BackgroundBeams = ({
  className,
}: {
  className?: string;
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div
      className={cn(
        "absolute top-0 left-0 w-full h-full -z-10",
        className
      )}
    >
      <div className="absolute inset-0 h-full w-full bg-background bg-[radial-gradient(#272F44,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute inset-0 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)]"></div>
    </div>
  );
};
