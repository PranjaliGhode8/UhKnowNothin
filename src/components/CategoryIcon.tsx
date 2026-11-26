"use client";

import React from "react";
import {
  Compass,
  Feather,
  FlaskConical,
  HeartPulse,
  Landmark,
  MoonStar,
  Orbit,
  Sparkles,
} from "lucide-react";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "MoonStar":
      return <MoonStar className={className} />;
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "Landmark":
      return <Landmark className={className} />;
    case "Orbit":
      return <Orbit className={className} />;
    case "Feather":
      return <Feather className={className} />;
    case "FlaskConical":
      return <FlaskConical className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
