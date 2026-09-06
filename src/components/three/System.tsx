"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PLANETS, type PlanetSpec } from "@/data/content";
import type { SceneColors } from "./useSceneColors";

/* ------------------------------------------------------------------
   Shaders — a body lit by the sun at the origin, with a soft limb and
   faint latitude banding so each world reads as a place, not a ball.
   ------------------------------------------------------------------ */
const VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vP; varying vec3 vO;
  void main() {
    vN = normalize(normalMatrix * normal);
    vO = normalize(normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vP = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const BODY_FRAG = /* glsl */ `
  uniform vec3 uA; uniform vec3 uB; uniform vec3 uRim; uniform vec3 uSun;
  uniform float uTime; uniform float uAmbient; uniform float uPaper;
  varying vec3 vN; varying vec3 vP; varying vec3 vO;
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(-vP);
    vec3 L = normalize(uSun - vP);
    float diff = max(dot(N, L), 0.0);
    float f = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    float band = 0.5 + 0.5 * sin(vO.y * 9.0 + sin(vO.x * 4.0 + uTime * 0.05) * 1.2);
    // On paper the mix leans on each body's dark tone instead of its bright one,
    // or the mint and sage planets read as smudges of the background.
    float k = mix(band * 0.55 + 0.25, band * 0.40 + 0.04, uPaper);
    vec3 body = mix(uB, uA, k);
    vec3 col = body * (0.05 + 0.10 * uAmbient + 0.95 * diff)
             + body * f * 0.55
             + uRim * pow(f, 3.0) * 0.30 * (0.25 + diff);
    // These bodies are pastels chosen to glow against black. On paper the same
    // colours disappear, so deepen the midtones and press the limb darker —
    // enough contrast to read as an object rather than a smudge.
    vec3 paper = pow(clamp(col, 0.0, 1.0), vec3(1.5)) * 0.86
               + uRim * pow(f, 2.0) * 0.16;
    gl_FragColor = vec4(mix(col, paper, uPaper), 1.0);
  }
`;

const SUN_FRAG = /* glsl */ `
  uniform vec3 uA; uniform vec3 uB; uniform float uTime;
  varying vec3 vN; varying vec3 vP; varying vec3 vO;
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(-vP);
    float f = pow(1.0 - max(dot(N, V), 0.0), 1.6);
    float g = 0.5 + 0.5 * sin(vO.x * 7.0 + uTime * 0.6) * sin(vO.y * 6.0 - uTime * 0.4);
    gl_FragColor = vec4(mix(uA, uB, f * 0.85 + g * 0.10), 1.0);
  }
`;

/** Soft radial sprite used for the corona and the stars. */
function useSpriteTexture(soft: boolean) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(soft ? 0.22 : 0.4, `rgba(255,255,255,${soft ? 0.5 : 0.85})`);
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [soft]);
}

/** Live world positions, shared with the label layer. */
export const planetPositions: THREE.Vector3[] = PLANETS.map(() => new THREE.Vector3());

export function orbitPosition(p: PlanetSpec, t: number, out: THREE.Vector3) {
  const a = p.phase + t * p.speed;
  return out.set(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit);
}

/* ------------------------------------------------------------------ */

function Sun({ colors, quality }: { colors: SceneColors; quality: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const glow = useRef<THREE.Sprite>(null);
  const halo = useRef<THREE.Sprite>(null);
  const tex = useSpriteTexture(true);

  const uniforms = useMemo(
    () => ({
      uA: { value: colors.sun.clone() },
      uB: { value: colors.a1.clone() },
      uTime: { value: 0 },
    }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mat.current) {
      mat.current.uniforms.uTime.value = t;
      mat.current.uniforms.uA.value.copy(colors.sun);
      mat.current.uniforms.uB.value.copy(colors.dark ? colors.a1 : colors.corona);
    }
    const pulse = 1 + Math.sin(t * 1.3) * 0.03;
    glow.current?.scale.setScalar((colors.dark ? 5.2 : 2.9) * pulse);
    halo.current?.scale.setScalar(8 * (2 - pulse));
  });

  const blending = colors.dark ? THREE.AdditiveBlending : THREE.NormalBlending;

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.15, quality > 0.6 ? 48 : 24, quality > 0.6 ? 32 : 18]} />
        <shaderMaterial ref={mat} vertexShader={VERT} fragmentShader={SUN_FRAG} uniforms={uniforms} />
      </mesh>
      <sprite ref={glow} scale={colors.dark ? 5.2 : 2.9}>
        <spriteMaterial
          map={tex}
          color={colors.corona}
          transparent
          opacity={colors.dark ? 0.75 : 0.3}
          depthWrite={false}
          blending={blending}
        />
      </sprite>
      {/* the wide violet halo only makes sense as light on black */}
      {colors.dark && (
        <sprite ref={halo} scale={8}>
          <spriteMaterial
            map={tex}
            color={colors.a1}
            transparent
            opacity={0.16}
            depthWrite={false}
            blending={blending}
          />
        </sprite>
      )}
    </group>
  );
}

function Orbits({ colors }: { colors: SceneColors }) {
  // Built as real THREE objects: <line> in JSX collides with the SVG element.
  const lines = useMemo(
    () =>
      PLANETS.map((p) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 180; i++) {
          const a = (i / 180) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({ transparent: true });
        return new THREE.Line(geo, mat);
      }),
    [],
  );

  useFrame(() => {
    lines.forEach((l) => {
      const m = l.material as THREE.LineBasicMaterial;
      m.color.copy(colors.orbit);
      m.opacity = colors.dark ? 0.22 : 0.45;
    });
  });

  return (
    <>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </>
  );
}

function Planet({
  spec,
  index,
  colors,
  quality,
  sunView,
}: {
  spec: PlanetSpec;
  index: number;
  colors: SceneColors;
  quality: number;
  sunView: THREE.Vector3;
}) {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const moons = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uA: { value: new THREE.Color(spec.a) },
      uB: { value: new THREE.Color(spec.b) },
      uRim: { value: colors.rim.clone() },
      uSun: { value: sunView },
      uTime: { value: 0 },
      uAmbient: { value: colors.ambient },
      uPaper: { value: colors.dark ? 0 : 1 },
    }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const moonUniforms = useMemo(
    () =>
      Array.from({ length: spec.moons ?? 0 }, () => ({
        uA: { value: new THREE.Color("#D9D6E8") },
        uB: { value: new THREE.Color("#5D5A78") },
        uRim: { value: colors.rim.clone() },
        uSun: { value: sunView },
        uTime: { value: 0 },
        uAmbient: { value: colors.ambient },
        uPaper: { value: colors.dark ? 0 : 1 },
      })),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  /* eslint-disable react-hooks/immutability -- per-frame uniform and
     transform updates are how R3F animates; nothing here feeds React state. */
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pos = planetPositions[index];
    orbitPosition(spec, t, pos);
    group.current?.position.copy(pos);
    if (body.current) body.current.rotation.y = t * spec.spin * 0.3;
    if (ring.current) ring.current.rotation.z = t * 0.05;

    uniforms.uTime.value = t;
    uniforms.uRim.value.copy(colors.rim);
    uniforms.uAmbient.value = colors.ambient;
    uniforms.uPaper.value = colors.dark ? 0 : 1;

    moons.current?.children.forEach((m, k) => {
      const d = spec.radius * (2.1 + k * 0.8);
      const a = k * 2.1 + t * (0.9 + k * 0.5);
      m.position.set(Math.cos(a) * d, Math.sin(a * 0.7) * d * 0.18, Math.sin(a) * d);
      const u = moonUniforms[k];
      if (u) {
        u.uTime.value = t;
        u.uRim.value.copy(colors.rim);
        u.uAmbient.value = colors.ambient;
        u.uPaper.value = colors.dark ? 0 : 1;
      }
    });
  });
  /* eslint-enable react-hooks/immutability */

  const seg = quality > 0.6 ? 56 : 28;

  return (
    <group ref={group}>
      <mesh ref={body}>
        <sphereGeometry args={[spec.radius, seg, Math.round(seg * 0.64)]} />
        <shaderMaterial vertexShader={VERT} fragmentShader={BODY_FRAG} uniforms={uniforms} />
      </mesh>

      {spec.ring && (
        <mesh ref={ring} rotation={[Math.PI / 2 + spec.ring.tilt, 0.4, 0]}>
          <ringGeometry args={[spec.radius * spec.ring.inner, spec.radius * spec.ring.outer, 96]} />
          {/* the ring is drawn in the body's bright tone, which on paper is a
              pale disc floating over a pale ground — so on light it uses the
              dark tone and sits back */}
          <meshBasicMaterial
            color={colors.dark ? spec.a : spec.b}
            transparent
            opacity={colors.dark ? 0.38 : 0.26}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={moons}>
        {moonUniforms.map((u, k) => (
          <mesh key={k}>
            <sphereGeometry args={[spec.radius * 0.2, 16, 12]} />
            <shaderMaterial vertexShader={VERT} fragmentShader={BODY_FRAG} uniforms={u} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Stars({ colors, count }: { colors: SceneColors; count: number }) {
  const tex = useSpriteTexture(false);
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    // A fixed seed: the sky is the same on every load, and generating it is
    // pure, so React may re-run this freely.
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

export function SolarSystem({
  colors,
  quality,
  sunView,
}: {
  colors: SceneColors;
  quality: number;
  sunView: THREE.Vector3;
}) {
  return (
    <group>
      <Sun colors={colors} quality={quality} />
      <Orbits colors={colors} />
      {PLANETS.map((spec, i) => (
        <Planet key={i} spec={spec} index={i} colors={colors} quality={quality} sunView={sunView} />
      ))}
      <Stars colors={colors} count={quality > 0.6 ? 1100 : 450} />
    </group>
  );
}
