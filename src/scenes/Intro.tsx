import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DitherDissolve } from "../components/DitherDissolve";
import { Flash } from "../components/Flash";
import { inter } from "../fonts";

export const Intro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames: D,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 });
  const outDither = interpolate(frame, [D - 22, D - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #12203b 0%, #05070c 60%, #000 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <DitherDissolve progress={outDither} seed={5}>
        <div style={{ textAlign: "center", fontFamily: inter, color: "#fff" }}>
          <div
            style={{
              fontSize: 150,
              fontWeight: 800,
              letterSpacing: 26,
              paddingLeft: 26,
              transform: `scale(${interpolate(enter, [0, 1], [0.82, 1])})`,
              opacity: enter,
            }}
          >
            TESLA
          </div>
          <div
            style={{
              fontSize: 30,
              letterSpacing: 10,
              opacity: interpolate(enter, [0.4, 1], [0, 0.7], { extrapolateLeft: "clamp" }),
              marginTop: 10,
            }}
          >
            PERFORMANCE, BY THE NUMBERS
          </div>
        </div>
      </DitherDissolve>
      <Flash local={frame} duration={16} />
    </AbsoluteFill>
  );
};
