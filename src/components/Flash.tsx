import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

// A bright full-frame flash. `local` is the frame count since the flash started;
// the flash spikes instantly then decays, used to punch scene transitions.
export const Flash: React.FC<{
  local: number;
  duration?: number;
  color?: string;
}> = ({ local, duration = 12, color = "#ffffff" }) => {
  const opacity = interpolate(local, [0, 1, duration], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (opacity <= 0.001) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};
