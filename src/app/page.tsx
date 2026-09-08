import { Nav } from "@/components/ui/Nav";
import { Reveal } from "@/components/ui/Reveal";
import { SmoothAnchors } from "@/components/ui/SmoothAnchors";
import { AgentScene } from "@/components/three/AgentScene";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Inside } from "@/components/sections/Inside";
import { Experience } from "@/components/sections/Experience";
import { Stack } from "@/components/sections/Stack";
import { ActBreak } from "@/components/sections/ActBreak";
import { Work } from "@/components/sections/Work";
import { Recognition } from "@/components/sections/Recognition";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <AgentScene />
      <div className="grain" aria-hidden />

      <Nav />
      <Reveal />
      <SmoothAnchors />

      <main>
        <Hero />
        <About />
        <Inside />
        <Experience />
        <Stack />
        <ActBreak />
        <Work />
        <Recognition />
        <Contact />
      </main>
    </>
  );
}
