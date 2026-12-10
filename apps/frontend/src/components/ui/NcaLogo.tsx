"use client";

import Image from "next/image";
import { useState } from "react";

interface NcaLogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  alt?: string;
}

function LogoWatermark({
  className = "",
  alt = "",
}: {
  className?: string;
  alt?: string;
}) {
  const labelled = alt.trim().length > 0;

  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      className={`${className} text-white/35`}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? alt : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      {labelled && <title>{alt}</title>}
      <path
        d="M8 32c10 7 29 9 48 3"
        stroke="#D92323"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M12.5 18.5h39a4 4 0 0 1 4 4v11h-47v-11a4 4 0 0 1 4-4Z"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M23 18v-3a9 9 0 0 1 18 0v3"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="29.5"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.55"
        fontSize="14"
        fontWeight="800"
        letterSpacing="-1"
      >
        NCA
      </text>
    </svg>
  );
}

export default function NcaLogo({
  className = "h-9 w-auto object-contain",
  width = 160,
  height = 108,
  priority = false,
  alt = "NCA Campus Market",
}: NcaLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <LogoWatermark className={className} alt={alt} />;
  }

  return (
    <Image
      src="/images/nca-logo.png"
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
