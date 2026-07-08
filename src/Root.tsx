import React from "react";
import { Composition } from "remotion";
import { TeslaMetrics, TOTAL_FRAMES } from "./TeslaMetrics";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TeslaMetrics"
      component={TeslaMetrics}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
