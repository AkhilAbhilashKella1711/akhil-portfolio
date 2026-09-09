"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { Car } from "./Car";
import { useSceneColors, type SceneColors } from "./useSceneColors";
import { CAR_FOCUS } from "@/data/content";
import { slideStore, bindPointer } from "@/lib/slides";
import { prefersReducedMotion } from "@/lib/utils";

/* ------------------------------------------------------------------
   The flight plan.

   Every slide frames the car from its own angle, off-centre so the text
   column stays clear; the intro and Contact are the wide, nearly-assembled
   establishing shots that bookend the deck. Between two slides the camera
   lerps between the two framings and lifts, arcing over the car instead of
   cutting through it — same move as before, now orbiting one object instead
   of flying between several.
   ------------------------------------------------------------------ */

type Pose = { pos: THREE.Vector3; target: THREE.Vector3; up: THREE.Vector3 };

/** Where the camera sits, in the orbit's own terms rather than as a point. */
type Framing = {
  az: number;
  el: number;
  distFactor: number;
  bx: number;
  by: number;
  bz: number;
  fov: number;
};

/** The deck's usual lens; slides may widen it (see CarFocus.fov). */
const FOV_DEG = 32;

const UP = new THREE.Vector3(0, 1, 0);
const ALT_UP = new THREE.Vector3(0, 0, 1);
const _dir = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _off = new THREE.Vector3();
const _proj = new THREE.Vector3();
const _anchor = new THREE.Vector3();
const _pivot = new THREE.Vector3();

/** `center`, biased toward whichever region of the car this slide frames. */
function pivotFor(bias: { x?: number; y?: number; z?: number }, out: THREE.Vector3) {
  const c = slideStore.car.center;
  const h = slideStore.car.halfExtents;
  out.set(c.x + (bias.x ?? 0) * h.x, c.y + (bias.y ?? 0) * h.y, c.z + (bias.z ?? 0) * h.z);
  return out;
}

function framingFor(slide: number, out: Framing) {
  const spec = CAR_FOCUS[Math.max(0, Math.min(CAR_FOCUS.length - 1, slide))];
  out.az = spec.az;
  out.el = spec.el;
  out.distFactor = spec.distFactor;
  out.bx = spec.bias?.x ?? 0;
  out.by = spec.bias?.y ?? 0;
  out.bz = spec.bias?.z ?? 0;
  out.fov = spec.fov ?? FOV_DEG;
  return out;
}

/** The signed shortest way round from `from` to `to`, in radians. */
function angleDelta(from: number, to: number) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/**
 * Blends two framings as an orbit. Interpolating the azimuth as an angle —
 * rather than lerping the two camera positions — is what keeps the move on
 * the outside of the car: a straight line between two points on a circle
 * cuts through the middle, so slides half a car apart used to swing the
 * camera through the bodywork. Going round by the shorter arc means any
 * pair of framings, however far apart, is a clean sweep at the right radius.
 */
function blendFraming(a: Framing, b: Framing, f: number, out: Framing) {
  out.az = a.az + angleDelta(a.az, b.az) * f;
  out.el = a.el + (b.el - a.el) * f;
  out.distFactor = a.distFactor + (b.distFactor - a.distFactor) * f;
  out.bx = a.bx + (b.bx - a.bx) * f;
  out.by = a.by + (b.by - a.by) * f;
  out.bz = a.bz + (b.bz - a.bz) * f;
  out.fov = a.fov + (b.fov - a.fov) * f;
  return out;
}

function poseFrom(fr: Framing, aspect: number, mobile: boolean, out: Pose) {
  const radius = slideStore.car.radius;
  pivotFor({ x: fr.bx, y: fr.by, z: fr.bz }, _pivot);

  let dist = radius * fr.distFactor;
  if (mobile) dist *= 1.45;
  else if (aspect < 1.4) dist += (1.4 - aspect) * radius * 0.6;

  // How far the framing can slide sideways/up on screen and still leave the
  // car inside it — a fraction of the actual view frustum at this distance,
  // so it scales correctly with FOV and aspect instead of eating a fixed
  // fraction of `dist` regardless of how wide or narrow the shot is.
  const halfH = dist * Math.tan((fr.fov * Math.PI) / 360);
  const halfW = halfH * aspect;
  // The sideways slide keeps the car out from under the text column, but it
  // moves the camera as well as the framing — from inside the cabin that
  // walks it out through the door. Fade it away as the shot moves inside.
  const outside = Math.min(1, Math.max(0, (fr.distFactor - 0.7) / 0.6));
  const offX = mobile ? 0 : halfW * 0.3 * outside;
  const offY = (mobile ? dist * 0.22 : halfH * 0.16) * outside;

  _dir.set(Math.cos(fr.el) * Math.sin(fr.az), Math.sin(fr.el), Math.cos(fr.el) * Math.cos(fr.az));

  out.pos.copy(_pivot).addScaledVector(_dir, dist);
  _fwd.copy(_pivot).sub(out.pos).normalize();
  // Looking straight down, world up and the view direction are parallel and
  // the cross product collapses — the top-down slide needs another reference.
  _right.crossVectors(_fwd, Math.abs(_fwd.y) > 0.995 ? ALT_UP : UP).normalize();
  _camUp.crossVectors(_right, _fwd);

  // slide the look-at target so the layout leaves room for the text column
  _off.copy(_pivot).addScaledVector(_right, -offX).addScaledVector(_camUp, -offY);
  out.pos.add(_off).sub(_pivot);
  out.target.copy(_off);
  out.up.copy(_camUp);
}

const blank = (): Framing => ({ az: 0, el: 0, distFactor: 3, bx: 0, by: 0, bz: 0, fov: FOV_DEG });

function Rig({ mobile }: { mobile: boolean }) {
  const { camera, size } = useThree();
  const a = useRef<Framing>(blank());
  const b = useRef<Framing>(blank());
  const goal = useRef<Framing>(blank());
  const cur = useRef<Framing>(blank());
  const pose = useRef<Pose>({
    pos: new THREE.Vector3(),
    target: new THREE.Vector3(),
    up: new THREE.Vector3(0, 1, 0),
  });
  const ready = useRef(false);

  /* eslint-disable react-hooks/immutability -- useFrame drives the camera
     imperatively every frame; that mutation is the point of an R3F rig. */
  useFrame((state, delta) => {
    const aspect = size.width / Math.max(1, size.height);
    const beat = slideStore.beat;

    const i = Math.max(0, Math.min(CAR_FOCUS.length - 1, Math.floor(beat)));
    let f = beat - i;
    f = f * f * (3 - 2 * f); // smoothstep
    const j = Math.min(CAR_FOCUS.length - 1, i + 1);

    framingFor(i, a.current);
    framingFor(j, b.current);
    blendFraming(a.current, b.current, f, goal.current);

    if (!ready.current) {
      Object.assign(cur.current, goal.current);
      ready.current = true;
    }

    // Frame-rate independent damping, in orbit terms — the azimuth eases
    // round by the shorter arc, so the camera can never take a shortcut
    // across the middle no matter how far apart two slides sit.
    const k = (1 - Math.pow(0.0008, delta)) * 0.85;
    cur.current.az += angleDelta(cur.current.az, goal.current.az) * k;
    cur.current.el += (goal.current.el - cur.current.el) * k;
    cur.current.distFactor += (goal.current.distFactor - cur.current.distFactor) * k;
    cur.current.bx += (goal.current.bx - cur.current.bx) * k;
    cur.current.by += (goal.current.by - cur.current.by) * k;
    cur.current.bz += (goal.current.bz - cur.current.bz) * k;
    cur.current.fov += (goal.current.fov - cur.current.fov) * k;

    poseFrom(cur.current, aspect, mobile, pose.current);

    const cam = camera as THREE.PerspectiveCamera;
    if (Math.abs(cam.fov - cur.current.fov) > 1e-3) {
      cam.fov = cur.current.fov;
      cam.updateProjectionMatrix();
    }

    slideStore.smooth.x += (slideStore.pointer.x - slideStore.smooth.x) * 0.05;
    slideStore.smooth.y += (slideStore.pointer.y - slideStore.smooth.y) * 0.05;

    camera.position.copy(pose.current.pos);
    camera.position.x += slideStore.smooth.x * 0.3;
    camera.position.y += slideStore.smooth.y * 0.2;
    camera.up.copy(pose.current.up);
    camera.lookAt(pose.current.target);
    camera.updateMatrixWorld();

    // project each slide's focus point so the HTML label layer can sit beside it
    const active = Math.round(beat);
    for (let n = 0; n < CAR_FOCUS.length - 1; n++) {
      const spec = CAR_FOCUS[n + 1];
      pivotFor(spec.bias ?? {}, _pivot);
      _anchor
        .set(Math.cos(spec.el) * Math.sin(spec.az), Math.sin(spec.el), Math.cos(spec.el) * Math.cos(spec.az))
        .multiplyScalar(slideStore.car.radius * 1.08)
        .add(_pivot);
      _anchor.y += slideStore.car.radius * 0.35;
      _proj.copy(_anchor).project(camera);
      const point = (slideStore.labels[n] ??= { x: 0, y: 0, on: false });
      const off = _proj.z > 1 || Math.abs(_proj.x) > 1.08 || Math.abs(_proj.y) > 1.08;
      point.x = (_proj.x * 0.5 + 0.5) * size.width;
      point.y = (-_proj.y * 0.5 + 0.5) * size.height;
      point.on = !off && n + 1 === active;
      if (off) point.x = -9999;
    }
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}

/** A quiet backdrop field, unrelated to the car — same starfield as before. */
function useSpriteTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.4, "rgba(255,255,255,0.85)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

function Stars({ colors, count }: { colors: SceneColors; count: number }) {
  const tex = useSpriteTexture();
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    let seed = 0x9e3779b9;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0xffffffff;
    };
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      const r = 40 + rand() * 60;
      arr[i * 3] = Math.sin(ph) * Math.cos(th) * r;
      arr[i * 3 + 1] = Math.cos(ph) * r;
      arr[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);

  useFrame((state) => {
    if (points.current) points.current.rotation.y = state.clock.elapsedTime * 0.004;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        map={tex}
        color={colors.star}
        size={0.22}
        sizeAttenuation
        transparent
        opacity={colors.starOpacity}
        depthWrite={false}
        blending={colors.dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

export function Scene() {
  const colors = useSceneColors();
  const [tier, setTier] = useState<"high" | "mid" | "low">("high");
  const [mobile, setMobile] = useState(false);
  const [ready, setReady] = useState(false);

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
        camera={{ position: [0, 4, 16], fov: 32, near: 0.1, far: 200 }}
        frameloop={tier === "low" ? "demand" : "always"}
      >
        <Rig mobile={mobile} />

        <hemisphereLight
          color={colors.dark ? "#4A4D66" : "#F4F2EC"}
          groundColor={colors.dark ? "#0A0A12" : "#C9C6BC"}
          intensity={colors.dark ? 0.5 : 0.9}
        />
        <directionalLight position={[6, 9, 4]} intensity={colors.dark ? 1.6 : 2.2} color={colors.sun} />
        <directionalLight position={[-8, 4, -6]} intensity={colors.dark ? 0.35 : 0.5} color={colors.a1} />

        <Suspense fallback={null}>
          <Car quality={quality} />
          {/* procedural studio rig — no HDR fetch, just lit panels reflected in the paint and glass */}
          <Environment resolution={tier === "high" ? 256 : 128}>
            <Lightformer form="rect" color={colors.dark ? "#9AA0C8" : "#FFFFFF"} intensity={2} position={[0, 6, -5]} scale={[10, 6, 1]} />
            <Lightformer form="rect" color="#FFFFFF" intensity={1.1} position={[6, 3, 6]} rotation={[0, -Math.PI / 4, 0]} scale={[6, 4, 1]} />
            <Lightformer form="rect" color="#FFFFFF" intensity={1.1} position={[-6, 3, 6]} rotation={[0, Math.PI / 4, 0]} scale={[6, 4, 1]} />
            <Lightformer form="ring" color={colors.sun} intensity={colors.dark ? 3 : 1} position={[0, 2.2, 8]} scale={4} />
          </Environment>
        </Suspense>

        <Stars colors={colors} count={quality > 0.6 ? 900 : 350} />

        {tier === "high" && (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={colors.bloom * 0.6}
              luminanceThreshold={colors.dark ? 0.5 : 0.75}
              luminanceSmoothing={0.3}
              mipmapBlur
              radius={0.6}
            />
            <Vignette eskil={false} offset={0.32} darkness={colors.dark ? 0.55 : 0.15} />
          </EffectComposer>
        )}

        <AdaptiveDpr pixelated={false} />
        <Preload all />
      </Canvas>
    </div>
  );
}
