import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Vehicle } from "../data";

const BODIES: Record<Vehicle["body"], string> = {
  sedan:
    "M70,300 L70,252 C82,214 128,208 182,203 C214,152 305,120 435,115 C566,110 648,120 700,152 C772,183 828,206 905,216 C948,224 952,252 946,300 Z",
  suv:
    "M70,300 L70,242 C80,206 126,200 184,196 C218,150 305,118 438,114 C566,110 686,116 748,150 L770,196 C866,201 918,206 942,216 C950,240 950,270 944,300 Z",
  truck:
    "M64,300 L64,256 L338,150 L940,150 L940,214 L948,300 Z",
};

const WHEELS: Record<Vehicle["body"], [number, number]> = {
  sedan: [255, 762],
  suv: [255, 762],
  truck: [255, 800],
};

// A stylized, procedurally-drawn Tesla scene that stands in for a photo.
// `reveal` (0 → 1) brings it "into view": from dark, blurred and zoomed to
// sharp, bright and settled.
export const CarPhoto: React.FC<{ vehicle: Vehicle; reveal: number }> = ({
  vehicle,
  reveal,
}) => {
  const frame = useCurrentFrame();
  const r = Math.max(0, Math.min(1, reveal));

  const blur = interpolate(r, [0, 1], [26, 0]);
  const brightness = interpolate(r, [0, 1], [0.25, 1.08]);
  const scale = interpolate(r, [0, 1], [1.18, 1]);
  const [w1, w2] = WHEELS[vehicle.body];

  // Slowly drifting light streaks for a motion-photo feel.
  const streaks = Array.from({ length: 6 });

  return (
    <AbsoluteFill
      style={{
        filter: `blur(${blur}px) brightness(${brightness})`,
        transform: `scale(${scale})`,
        backgroundColor: vehicle.colorA,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="env" cx="50%" cy="38%" r="75%">
            <stop offset="0%" stopColor={vehicle.colorB} stopOpacity="0.55" />
            <stop offset="45%" stopColor={vehicle.colorA} stopOpacity="1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b3340" />
            <stop offset="55%" stopColor="#0e1218" />
            <stop offset="100%" stopColor="#05070a" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={vehicle.colorB} stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Environment */}
        <rect x="0" y="0" width="1600" height="900" fill="url(#env)" />

        {/* Light streaks */}
        <g opacity={0.5 * r}>
          {streaks.map((_, i) => {
            const y = 120 + i * 120;
            const speed = 0.6 + i * 0.35;
            const x = ((frame * speed * 14) % 2200) - 300;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={interpolate(i % 3, [0, 2], [140, 320])}
                height={3}
                rx={2}
                fill={vehicle.colorB}
                opacity={0.4}
              />
            );
          })}
        </g>

        {/* Reflective floor glow */}
        <ellipse cx="800" cy="720" rx="640" ry="90" fill="url(#floor)" />

        {/* Car */}
        <g transform="translate(300,340)">
          {/* Body shadow */}
          <ellipse cx="500" cy="316" rx="470" ry="34" fill="#000" opacity="0.5" />
          <path d={BODIES[vehicle.body]} fill="url(#body)" stroke={vehicle.colorB} strokeWidth={2.5} strokeOpacity={0.9} />
          {/* Greenhouse / windows */}
          {vehicle.body !== "truck" ? (
            <path
              d="M245,168 C330,140 560,138 700,168 L660,200 L300,200 Z"
              fill="#0b1622"
              stroke={vehicle.colorB}
              strokeWidth={1.5}
              strokeOpacity={0.5}
            />
          ) : (
            <path
              d="M360,164 L900,164 L900,208 L360,208 Z"
              fill="#0b1622"
              stroke={vehicle.colorB}
              strokeWidth={1.5}
              strokeOpacity={0.5}
            />
          )}
          {/* Head + tail light glow */}
          <circle cx="928" cy="250" r="10" fill="#fff" opacity={0.85 * r} />
          <rect x="70" y="238" width="10" height="22" rx="4" fill={vehicle.colorB} opacity={0.9 * r} />

          {/* Wheels */}
          {[w1, w2].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="300" r="64" fill="#05070a" stroke="#1a2029" strokeWidth={6} />
              <circle cx={cx} cy="300" r="30" fill="none" stroke={vehicle.colorB} strokeWidth={5} opacity={0.85} />
              <circle cx={cx} cy="300" r="8" fill="#2a323d" />
            </g>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
