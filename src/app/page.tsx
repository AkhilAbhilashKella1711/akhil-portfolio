"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { Preloader } from "@/components/ui/Preloader";
import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/ui/Nav";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SlideDeck, Slide, SlideIndex } from "@/components/ui/SlideDeck";
import { PlanetLabels } from "@/components/ui/PlanetLabels";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { Signal } from "@/components/sections/Signal";
import { Approach } from "@/components/sections/Approach";
import { Experience } from "@/components/sections/Experience";
import { Systems } from "@/components/sections/Systems";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { Recognition } from "@/components/sections/Recognition";
import { Contact } from "@/components/sections/Contact";

const Scene = dynamic(() => import("@/components/three/Scene").then((m) => m.Scene), { ssr: false });

export default function Home() {
  const [started, setStarted] = useState(false);
  const onDone = useCallback(() => setStarted(true), []);

  return (
    <>
      <Preloader onDone={onDone} />
      <Cursor />
      <ScrollProgress />

      <Scene />
      <div className="veil" aria-hidden />
      <div className="grain" aria-hidden />
      <PlanetLabels />

      <Nav />
      <SlideIndex />

      <SlideDeck>
        <Slide id="intro" className="relative">
          <Hero start={started} />
          <div className="hero-ticker">
            <Ticker />
          </div>
        </Slide>

        <Slide id="signal">
          <Signal />
        </Slide>

        <Slide id="approach">
          <Approach />
        </Slide>

        <Slide id="experience">
          <Experience />
        </Slide>

        <Slide id="systems" wide>
          <Systems />
        </Slide>

        <Slide id="work">
          <Work />
        </Slide>

        <Slide id="stack">
          <Stack />
        </Slide>

        <Slide id="recognition">
          <Recognition />
        </Slide>

        <Slide id="contact">
          <Contact />
        </Slide>
      </SlideDeck>
    </>
  );
}
