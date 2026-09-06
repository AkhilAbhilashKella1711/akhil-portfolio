"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export type SceneColors = {
  dark: boolean;
  a1: THREE.Color;
  a2: THREE.Color;
  a3: THREE.Color;
  /** Sun core and its corona */
  sun: THREE.Color;
  corona: THREE.Color;
  /** Orbit rings and the star field */
  orbit: THREE.Color;
  star: THREE.Color;
  rim: THREE.Color;
  fog: THREE.Color;
  /** How much of the body colour survives on the night side */
  ambient: number;
  starOpacity: number;
  bloom: number;
};

const PALETTE = {
  dark: {
    a1: "#8B75FF", a2: "#2FE6D6", a3: "#FF7A45",
    sun: "#FFF4DC", corona: "#FFD9A8", orbit: "#7B7A9A", star: "#C9C6E6",
    rim: "#FFFFFF", fog: "#06070B",
    ambient: 1, starOpacity: 0.55, bloom: 0.9,
  },
  // On paper there is nothing to glow against: additive light reads as haze, so
  // the light theme leans on line contrast and a darker terminator instead.
  light: {
    a1: "#4A2FD4", a2: "#0B8177", a3: "#C4441A",
    sun: "#F7CE7E", corona: "#E39A45", orbit: "#3E3C55", star: "#6E6C88",
    rim: "#0A0B0F", fog: "#F3F2EE",
    ambient: 0.3, starOpacity: 0.2, bloom: 0.06,
  },
};

export function useSceneColors(): SceneColors {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // The server cannot know the theme, so the scene renders dark until the
  // client says otherwise; flipping after mount is the point, not an accident.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const dark = mounted ? resolvedTheme !== "light" : true;

  return useMemo(() => {
    const p = dark ? PALETTE.dark : PALETTE.light;
    return {
      dark,
      a1: new THREE.Color(p.a1),
      a2: new THREE.Color(p.a2),
      a3: new THREE.Color(p.a3),
      sun: new THREE.Color(p.sun),
      corona: new THREE.Color(p.corona),
      orbit: new THREE.Color(p.orbit),
      star: new THREE.Color(p.star),
      rim: new THREE.Color(p.rim),
      fog: new THREE.Color(p.fog),
      ambient: p.ambient,
      starOpacity: p.starOpacity,
      bloom: p.bloom,
    };
  }, [dark]);
}
