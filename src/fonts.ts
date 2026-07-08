import { useEffect, useState } from "react";
import { staticFile, delayRender, continueRender } from "remotion";

// Self-hosted fonts so rendering never depends on an external font CDN.
export const inter = "Inter";
export const orbitron = "Orbitron";

// Loads the local font files and blocks rendering until they are ready.
// Called once from the root composition.
export const useLoadFonts = () => {
  const [handle] = useState(() => delayRender("load-fonts"));

  useEffect(() => {
    if (!("fonts" in document)) {
      continueRender(handle);
      return;
    }
    const faces = [
      new FontFace("Inter", `url(${staticFile("fonts/Inter.woff2")}) format('woff2')`),
      new FontFace("Orbitron", `url(${staticFile("fonts/Orbitron.woff2")}) format('woff2')`),
    ];
    Promise.all(faces.map((f) => f.load()))
      .then((loaded) => {
        loaded.forEach((f) => document.fonts.add(f));
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
};
