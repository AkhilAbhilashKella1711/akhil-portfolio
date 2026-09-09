"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export type SceneColors = {
  dark: boolean;
  a1: THREE.Color;
  a2: THREE.Color;
  a3: THREE.Color;
  /** Key light color, and the accent tint on the studio rig's ring lightformer */
  sun: THREE.Color;
  star: THREE.Color;
  fog: THREE.Color;
  starOpacity: number;
  bloom: number;
};

const PALETTE = {
  dark: {
    a1: "#8B75FF", a2: "#2FE6D6", a3: "#FF7A45",
    sun: "#FFF4DC", star: "#C9C6E6", fog: "#06070B",
    starOpacity: 0.55, bloom: 0.9,
  },
  // On paper there is nothing to glow against: additive light reads as haze, so
  // the light theme leans on line contrast and a darker terminator instead.
  light: {
    a1: "#4A2FD4", a2: "#0B8177", a3: "#C4441A",
    sun: "#F7CE7E", star: "#6E6C88", fog: "#F3F2EE",
    starOpacity: 0.2, bloom: 0.06,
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
      star: new THREE.Color(p.star),
      fog: new THREE.Color(p.fog),
      starOpacity: p.starOpacity,
      bloom: p.bloom,
    };
  }, [dark]);
}
