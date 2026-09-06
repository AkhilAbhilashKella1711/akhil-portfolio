"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { SolarSystem, orbitPosition, planetPositions } from "./System";
import { useSceneColors } from "./useSceneColors";
import { PLANETS } from "@/data/content";
import { slideStore, bindPointer } from "@/lib/slides";
import { prefersReducedMotion } from "@/lib/utils";

/* ------------------------------------------------------------------
   The flight plan.

   Every slide frames its own planet just off-centre, sunlit from the
   middle of the system; the intro is the establishing shot of the whole
   thing. Between two slides the camera lerps between the two framings
   and lifts, so it arcs over the system instead of cutting through it.
   ------------------------------------------------------------------ */

type Pose = { pos: THREE.Vector3; target: THREE.Vector3 };

const UP = new THREE.Vector3(0, 1, 0);
const _c = new THREE.Vector3();
const _u = new THREE.Vector3();
const _v = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _off = new THREE.Vector3();
const _proj = new THREE.Vector3();

function poseFor(slide: number, t: number, aspect: number, mobile: boolean, out: Pose) {
  // slide 0 is the wide shot; slide n frames PLANETS[n - 1]
  const planet = slide - 1;
  let dist: number, az: number, el: number, offX: number, offY: number;

  if (planet < 0) {
    _c.set(0, 0, 0);
    _u.set(1, 0, 0);
    dist = 27;
    az = 0.9;
    el = 0.58;
    offX = 4.6;
    offY = 1.0;
  } else {
    const spec = PLANETS[Math.min(PLANETS.length - 1, planet)];
    orbitPosition(spec, t, _c);
    _u.copy(_c).normalize();
    dist = spec.radius * 6.4 + 1.9;
    az = 1.45;
    el = 0.3;
    offX = dist * (planet === 4 ? 0.46 : 0.36);
    offY = spec.radius * 0.1;
    if (planet === PLANETS.length - 1) {
      dist = 11;
      el = 0.45;
      offX = 3.2;
    }
  }

  if (mobile) {
    offX = 0;
    dist *= 1.5;
    offY = dist * 0.26;
  } else if (aspect < 1.4) {
    dist += (1.4 - aspect) * 3;
  }

  // orbital basis around the planet's own radial direction
  _v.set(-_u.z, 0, _u.x);
  _dir
    .copy(_u)
    .multiplyScalar(Math.cos(el) * Math.cos(az))
    .addScaledVector(_v, Math.cos(el) * Math.sin(az))
    .addScaledVector(UP, Math.sin(el));

  out.pos.copy(_c).addScaledVector(_dir, dist);
  _fwd.copy(_c).sub(out.pos).normalize();
  _right.crossVectors(_fwd, UP).normalize();
  _camUp.crossVectors(_right, _fwd);

  // slide the look-at target so the planet lands where the layout leaves room
  _off.copy(_c).addScaledVector(_right, -offX).addScaledVector(_camUp, -offY);
  out.pos.add(_off).sub(_c);
  out.target.copy(_off);
}

function Rig({ sunView, mobile }: { sunView: THREE.Vector3; mobile: boolean }) {
  const { camera, size } = useThree();
  const a = useRef<Pose>({ pos: new THREE.Vector3(), target: new THREE.Vector3() });
  const b = useRef<Pose>({ pos: new THREE.Vector3(), target: new THREE.Vector3() });
  const goalPos = useRef(new THREE.Vector3());
  const goalTgt = useRef(new THREE.Vector3());
  const curPos = useRef(new THREE.Vector3());
  const curTgt = useRef(new THREE.Vector3());
  const ready = useRef(false);

  /* eslint-disable react-hooks/immutability -- useFrame drives the camera
     imperatively every frame; that mutation is the point of an R3F rig. */
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const aspect = size.width / Math.max(1, size.height);
    const beat = slideStore.beat;

    const i = Math.max(0, Math.min(PLANETS.length, Math.floor(beat)));
    let f = beat - i;
    f = f * f * (3 - 2 * f); // smoothstep

    poseFor(i, t, aspect, mobile, a.current);
    poseFor(Math.min(PLANETS.length, i + 1), t, aspect, mobile, b.current);

    goalPos.current.copy(a.current.pos).lerp(b.current.pos, f);
    goalTgt.current.copy(a.current.target).lerp(b.current.target, f);
    goalPos.current.y += Math.sin(f * Math.PI) * 3.5; // arc over, never through

    if (!ready.current) {
      curPos.current.copy(goalPos.current);
      curTgt.current.copy(goalTgt.current);
      ready.current = true;
    }

    // frame-rate independent damping
    const k = 1 - Math.pow(0.0008, delta);
    curPos.current.lerp(goalPos.current, k * 0.85);
    curTgt.current.lerp(goalTgt.current, k * 0.85);

    slideStore.smooth.x += (slideStore.pointer.x - slideStore.smooth.x) * 0.05;
    slideStore.smooth.y += (slideStore.pointer.y - slideStore.smooth.y) * 0.05;

    camera.position.copy(curPos.current);
    camera.position.x += slideStore.smooth.x * 0.35;
    camera.position.y += slideStore.smooth.y * 0.25;
    camera.lookAt(curTgt.current);
    camera.updateMatrixWorld();

    // the sun sits at the origin — hand its view-space position to the shaders
    sunView.set(0, 0, 0).applyMatrix4(camera.matrixWorldInverse);

    // project each planet so the HTML label layer can sit beside it
    const active = Math.round(beat) - 1;
    for (let n = 0; n < planetPositions.length; n++) {
      _proj.copy(planetPositions[n]);
      _proj.y += PLANETS[n].radius * 1.1;
      _proj.project(camera);
      const point = (slideStore.labels[n] ??= { x: 0, y: 0, on: false });
      const off = _proj.z > 1 || Math.abs(_proj.x) > 1.08 || Math.abs(_proj.y) > 1.08;
      point.x = (_proj.x * 0.5 + 0.5) * size.width;
      point.y = (-_proj.y * 0.5 + 0.5) * size.height;
      point.on = !off && n === active;
      if (off) point.x = -9999;
    }
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}

export function Scene() {
  const colors = useSceneColors();
  const [tier, setTier] = useState<"high" | "mid" | "low">("high");
  const [mobile, setMobile] = useState(false);
  const [ready, setReady] = useState(false);
  const sunView = useMemo(() => new THREE.Vector3(0, 0, 12), []);

  useEffect(() => {
    bindPointer();
    const measure = () => setMobile(window.innerWidth < 900);
    measure();

    const cores = navigator.hardwareConcurrency ?? 4;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    // Device capability is only knowable on the client, so the tier is
    // resolved once after mount and never again.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTier(prefersReducedMotion() ? "low" : window.innerWidth < 780 || cores <= 4 || coarse ? "mid" : "high");
    setReady(true);

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  if (!ready) return <div className="fixed inset-0 z-0" aria-hidden />;

  const quality = tier === "high" ? 1 : 0.5;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={tier === "high" ? [1, 1.75] : [1, 1.35]}
        gl={{
          antialias: tier === "high",
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        camera={{ position: [0, 6, 27], fov: 38, near: 0.1, far: 200 }}
        frameloop={tier === "low" ? "demand" : "always"}
      >
        <Rig sunView={sunView} mobile={mobile} />
        <SolarSystem colors={colors} quality={quality} sunView={sunView} />

        {tier === "high" && (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={colors.bloom}
              luminanceThreshold={colors.dark ? 0.18 : 0.6}
              luminanceSmoothing={0.35}
              mipmapBlur
              radius={0.7}
            />
            <Vignette eskil={false} offset={0.3} darkness={colors.dark ? 0.6 : 0.15} />
          </EffectComposer>
        )}

        <AdaptiveDpr pixelated={false} />
        <Preload all />
      </Canvas>
    </div>
  );
}
