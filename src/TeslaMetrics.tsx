import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { VEHICLES } from "./data";
import { ModelScene } from "./scenes/ModelScene";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { useLoadFonts } from "./fonts";

export const INTRO_FRAMES = 55;
export const SCENE_FRAMES = 100;
export const OUTRO_FRAMES = 80;

export const TOTAL_FRAMES =
  INTRO_FRAMES + VEHICLES.length * SCENE_FRAMES + OUTRO_FRAMES;

export const TeslaMetrics: React.FC = () => {
  useLoadFonts();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Series>
        <Series.Sequence durationInFrames={INTRO_FRAMES}>
          <Intro durationInFrames={INTRO_FRAMES} />
        </Series.Sequence>
        {VEHICLES.map((v) => (
          <Series.Sequence key={v.name} durationInFrames={SCENE_FRAMES}>
            <ModelScene vehicle={v} durationInFrames={SCENE_FRAMES} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={OUTRO_FRAMES}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
