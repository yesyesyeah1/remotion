import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Vehicle } from "../data";
import { CarPhoto } from "../components/CarPhoto";
import { DitherDissolve } from "../components/DitherDissolve";
import { Flash } from "../components/Flash";
import { inter, orbitron } from "../fonts";

export const ModelScene: React.FC<{ vehicle: Vehicle; durationInFrames: number }> = ({
  vehicle,
  durationInFrames: D,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Metrics assemble in, hold, then dither away in the back half.
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  const ditherStart = D * 0.5;
  const ditherEnd = D * 0.92;

  // Photo comes more into view exactly as the metrics dither away.
  const reveal = interpolate(frame, [D * 0.42, D * 0.9], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Punchy flash on entry, gentle flash as the reveal completes.
  const revealFlash = frame - Math.round(D * 0.5);

  const gridDither = (i: number) => {
    const stagger = i * 6;
    return interpolate(
      frame,
      [ditherStart + stagger, ditherEnd + stagger],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
  };

  const headerDither = interpolate(frame, [ditherStart - 4, ditherEnd - 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Procedural "photo" underneath */}
      <CarPhoto vehicle={vehicle} reveal={reveal} />

      {/* Darkening scrim that lifts as the photo reveals, so text is legible early */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.15) 100%)",
          opacity: interpolate(reveal, [0.18, 1], [1, 0.15]),
        }}
      />

      {/* Metrics overlay */}
      <AbsoluteFill
        style={{
          padding: "90px 100px",
          justifyContent: "center",
          transform: `translateX(${interpolate(enter, [0, 1], [-40, 0])}px)`,
        }}
      >
        <DitherDissolve progress={headerDither} seed={9}>
          <div
            style={{
              fontFamily: inter,
              color: "#fff",
              opacity: enter,
            }}
          >
            <div style={{ fontSize: 20, letterSpacing: 8, color: vehicle.colorB, fontWeight: 800 }}>
              TESLA
            </div>
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, marginTop: 6 }}>
              {vehicle.name}
            </div>
            <div style={{ fontSize: 26, opacity: 0.75, marginTop: 8, fontWeight: 400 }}>
              {vehicle.tagline}
            </div>
          </div>
        </DitherDissolve>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 280px))",
            gap: 28,
            marginTop: 46,
          }}
        >
          {vehicle.metrics.map((m, i) => {
            const cardEnter = interpolate(enter, [0, 1], [30, 0]);
            return (
              <DitherDissolve key={m.label} progress={gridDither(i)} seed={i * 7 + 2}>
                <div
                  style={{
                    fontFamily: inter,
                    color: "#fff",
                    padding: "22px 26px",
                    borderRadius: 16,
                    background: "rgba(12,16,24,0.55)",
                    border: `1px solid ${vehicle.colorB}55`,
                    backdropFilter: "blur(6px)",
                    transform: `translateY(${cardEnter}px)`,
                    opacity: enter,
                  }}
                >
                  <div style={{ fontSize: 15, letterSpacing: 3, textTransform: "uppercase", opacity: 0.6 }}>
                    {m.label}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
                    <span style={{ fontFamily: orbitron, fontSize: 58, fontWeight: 900, color: vehicle.colorB }}>
                      {m.value}
                    </span>
                    <span style={{ fontSize: 22, fontWeight: 600, opacity: 0.85 }}>{m.unit}</span>
                  </div>
                </div>
              </DitherDissolve>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Flashes on top of everything */}
      <Flash local={frame} duration={13} />
      <Flash local={revealFlash} duration={10} color={vehicle.colorB} />
    </AbsoluteFill>
  );
};
