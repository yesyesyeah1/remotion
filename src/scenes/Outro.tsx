import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Flash } from "../components/Flash";
import { inter } from "../fonts";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  const line = interpolate(enter, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 50%, #0a1526 0%, #000 70%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center", fontFamily: inter, color: "#fff", opacity: enter }}>
        <div style={{ fontSize: 96, fontWeight: 800 }}>The Standard</div>
        <div
          style={{
            height: 3,
            width: interpolate(line, [0, 1], [0, 420]),
            background: "#1f6feb",
            margin: "22px auto",
          }}
        />
        <div style={{ fontSize: 28, opacity: 0.7, letterSpacing: 6 }}>tesla.com</div>
      </div>
      <Flash local={frame} duration={16} />
    </AbsoluteFill>
  );
};
