"use client";

import * as THREE from "three";
import { NAV } from "@/data/content";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Slide state shared between React and the WebGL layer.
 *
 * `beat` is continuous: 3.0 means slide 3 is framed, 3.5 means the camera is
 * halfway between slides 3 and 4. The scene interpolates poses along it, so
 * the flight between slides reads as one move rather than a cut.
 */
export type LabelPoint = { x: number; y: number; on: boolean };

export const slideStore = {
  beat: 0,
  index: 0,
  pointer: { x: 0, y: 0 },
  smooth: { x: 0, y: 0 },
  /** Screen position of each slide's focus point, written by the scene each frame. */
  labels: [] as LabelPoint[],
  /**
   * The car's bounds, written once by the Car component after the GLTF
   * loads (`ready` flips true then). `halfExtents` is world-space (x:
   * half-width, y: half-height, z: half-length) — the camera rig uses it to
   * bias a slide's look-at point toward a specific region (front, cabin, a
   * wheel, a flank) instead of always the geometric centre.
   */
  car: {
    center: new THREE.Vector3(0, 1.2, 0),
    radius: 4.6,
    halfExtents: new THREE.Vector3(1.9, 1.3, 4.6),
    ready: false,
  },
};

export const SLIDE_COUNT = NAV.length;

let bound = false;

export function bindPointer() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      slideStore.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      slideStore.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}

export function slideEls(): HTMLElement[] {
  return NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
}

export function currentIndex(): number {
  const els = slideEls();
  const probe = window.scrollY + window.innerHeight * 0.5;
  let i = 0;
  els.forEach((el, k) => {
    if (probe >= el.offsetTop) i = k;
  });
  return i;
}

/** Continuous position across the deck, for the camera. */
export function beatAt(): number {
  const els = slideEls();
  if (els.length < 2) return 0;
  const probe = window.scrollY + window.innerHeight * 0.02;
  let i = 0;
  els.forEach((el, k) => {
    if (probe >= el.offsetTop) i = k;
  });
  if (i >= els.length - 1) return els.length - 1;
  const span = Math.max(1, els[i + 1].offsetTop - els[i].offsetTop);
  return i + Math.min(1, Math.max(0, (probe - els[i].offsetTop) / span));
}

/** Fly to a slide, resetting the inner scroll of the one we leave behind. */
export function goToSlide(i: number) {
  const els = slideEls();
  const n = Math.max(0, Math.min(els.length - 1, i));
  const target = els[n];
  if (!target) return;

  const inner = target.querySelector<HTMLElement>("[data-slide-scroll]");
  if (inner) inner.scrollTop = 0;

  const lenis = window.__lenis;
  if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { duration: 1.15 });
  else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });

  window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>("[data-slide-scroll]").forEach((el) => {
      if (!target.contains(el)) el.scrollTop = 0;
    });
  }, 900);
}
