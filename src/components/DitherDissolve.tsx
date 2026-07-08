import React, { useMemo } from "react";

// Wraps children in an SVG filter that makes them "dither away": a fractal-noise
// mask thresholds pixels out in a grainy pattern while a displacement map scatters
// what remains. Driven entirely by `progress` (0 = fully visible, 1 = gone) so the
// render is deterministic per frame.
export const DitherDissolve: React.FC<{
  progress: number;
  seed?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ progress, seed = 3, children, style }) => {
  const p = Math.max(0, Math.min(1, progress));
  const id = useMemo(
    () => `dither-${Math.random().toString(36).slice(2)}`,
    [],
  );

  // Discrete threshold table: keep noise bins above the moving cutoff `p`.
  // As p climbs, more bins flip to 0 and the graphic erodes into grain.
  const bins = 24;
  const table = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < bins; i++) {
      arr.push(i / (bins - 1) > p ? 1 : 0);
    }
    return arr.join(" ");
  }, [p]);

  const displace = p * 55;
  // Fine grain early, then it opens up as the metric disperses.
  const freq = 0.55 + p * 0.35;

  return (
    <div style={style}>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden
      >
        <defs>
          <filter
            id={id}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={freq}
              numOctaves={2}
              seed={seed}
              stitchTiles="stitch"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displace}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feComponentTransfer in="noise" result="mask">
              <feFuncA type="discrete" tableValues={table} />
            </feComponentTransfer>
            <feComposite
              in="displaced"
              in2="mask"
              operator="in"
            />
          </filter>
        </defs>
      </svg>
      <div
        style={{
          filter: p > 0.001 ? `url(#${id})` : undefined,
          opacity: 1 - p * 0.35,
        }}
      >
        {children}
      </div>
    </div>
  );
};
