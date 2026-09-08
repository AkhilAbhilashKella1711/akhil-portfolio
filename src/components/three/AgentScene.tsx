"use client";

import { useEffect } from "react";
import { mountAgentScene } from "./agent-scene";

/**
 * Mounts the imperative agent scene once the sections it attaches to are in
 * the DOM. The canvas itself is fixed and clipped per frame to the plate that
 * is on screen, so it lives at the top of the tree rather than inside a
 * section.
 */
export function AgentScene() {
  useEffect(() => {
    let teardown: (() => void) | undefined;
    let raf = 0;

    // The scene reads #plate / #stage2 / #actplate out of the DOM, so give
    // React a frame to commit them before building the object graph.
    const start = () => {
      if (!document.getElementById("plate")) {
        raf = requestAnimationFrame(start);
        return;
      }
      teardown = mountAgentScene();
    };
    raf = requestAnimationFrame(start);

    return () => {
      cancelAnimationFrame(raf);
      teardown?.();
    };
  }, []);

  return <canvas id="stagecanvas" aria-hidden />;
}
