"use client";

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { slideStore } from "@/lib/slides";

const MODEL_URL = "/models/bmw/scene.gltf";

/**
 * The rest of the scene (camera near/far, light positions, the starfield
 * radius) is tuned assuming the car's half-length is roughly this many
 * units. The Sketchfab export's importer node carries an explicit 0.01
 * scale matrix (a raw FBX-to-metres conversion baked in by the exporter,
 * not a standard TRS field, so it's easy to miss) that leaves the loaded
 * model at a scale too small for those constants to mean anything — the
 * car after loading measures a few hundredths of a unit, not a few units.
 * Re-normalizing after load means the rest of the scene never has to know
 * or care what units the source asset actually shipped in.
 */
const TARGET_RADIUS = 4.6;

/**
 * The one material the two number plates share — `BMWmat_14_002` is used by
 * the front plate (a flat quad at the car's nose) and the rear one, and by
 * nothing else in the scan, so painting it paints both plates and only them.
 */
const PLATE_MATERIAL = "BMWmat_14_002";

/**
 * The boot lettering is one thin chrome strip carrying both badges: the
 * market badge sits at local x 0.66–0.96 and the model designation at
 * -1.00 to -0.70, with clear air between them. Re-indexing the strip to
 * keep only the triangles left of the gap drops the first and leaves the
 * second untouched — no edit to the shipped asset, and nothing else on the
 * car uses this mesh.
 */
const BOOT_BADGE_MESH = "158_206";
const BOOT_BADGE_SPLIT_X = 0.3;

function dropMarketBadge(mesh: THREE.Mesh) {
  const geom = (mesh.geometry = mesh.geometry.clone());
  const pos = geom.getAttribute("position");
  const index = geom.getIndex();
  const tris = index ? index.count / 3 : pos.count / 3;
  const at = (t: number, k: number) => (index ? index.getX(t * 3 + k) : t * 3 + k);

  const keep: number[] = [];
  for (let t = 0; t < tris; t++) {
    const a = at(t, 0);
    const b = at(t, 1);
    const c = at(t, 2);
    if ((pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3 < BOOT_BADGE_SPLIT_X) keep.push(a, b, c);
  }
  geom.setIndex(keep);
  geom.clearGroups();
}

/**
 * The wordmark from `app/icon.svg`, redrawn on a plate. Same geometry and
 * gradient as the SVG, stroked onto a canvas rather than rasterized from
 * the file so it needs no async load and stays crisp at any texture size.
 */
function makePlateTexture() {
  const W = 512;
  const H = 168; // ~3:1, the proportions of the plate quads in the model
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d")!;

  g.fillStyle = "#08090D";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(255,255,255,0.16)";
  g.lineWidth = 4;
  g.strokeRect(9, 9, W - 18, H - 18);

  // the glyph is authored in a 64×64 box; fit it to the plate's height
  const s = (H - 44) / 64;
  g.save();
  g.translate((W - 64 * s) / 2, (H - 64 * s) / 2);
  g.scale(s, s);

  const grad = g.createLinearGradient(10, 10, 54, 54);
  grad.addColorStop(0, "#8B75FF");
  grad.addColorStop(1, "#2FE6D6");
  g.strokeStyle = grad;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.lineWidth = 6;
  g.stroke(new Path2D("M11 54 L29 22 M29 22 L29 54 M17.6 44.7 L29 44.7 M29 37.2 L47 22 M29 37.2 L49 54"));
  g.lineWidth = 5;
  g.stroke(new Path2D("M23 17.5 L29 10.5 L35 17.5"));
  g.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false; // glTF UVs are authored with the origin at the top left
  tex.anisotropy = 8;
  return tex;
}

/**
 * The plates' shipped UVs address a sub-rectangle of the sheet the original
 * material was atlased onto, and only part of that rectangle is the visible
 * face — fitting artwork to them lands it cropped and off-centre. Both
 * plates are flat panels facing along the car's length, so projecting fresh
 * UVs straight from each vertex's X/Y puts the mark exactly on the face.
 *
 * `front` mirrors U for the rear plate: it is read from the other side, so
 * without the flip the mark would come out reversed.
 */
function applyPlateUvs(geometry: THREE.BufferGeometry, front: boolean) {
  const pos = geometry.getAttribute("position");
  if (!pos) return;
  geometry.computeBoundingBox();
  const bb = geometry.boundingBox!;
  const spanX = Math.max(bb.max.x - bb.min.x, 1e-6);
  const spanY = Math.max(bb.max.y - bb.min.y, 1e-6);

  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) - bb.min.x) / spanX;
    uv[i * 2] = front ? u : 1 - u;
    uv[i * 2 + 1] = (bb.max.y - pos.getY(i)) / spanY; // V grows downward, glTF style
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
}

/**
 * The model is rendered exactly as the asset ships it: the scene graph is
 * left intact and only a single uniform scale is applied to the group that
 * holds it. Nothing is reparented, split or displaced — the car stays the
 * car, and the slides move the camera around it instead. The only surface
 * that changes is the blank number plate, which gets the site's own mark.
 */
function prepare(scene: THREE.Group, quality: number) {
  scene.updateMatrixWorld(true);
  const plate = makePlateTexture();

  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = false;
    mesh.receiveShadow = false;

    if (mesh.name.includes(BOOT_BADGE_MESH)) dropMarketBadge(mesh);

    const shared = mesh.material as THREE.MeshPhysicalMaterial | undefined;
    if (!shared) return;

    if (shared.name === PLATE_MATERIAL) {
      // both cloned so the swap can't leak back into the loader's shared cache
      mesh.geometry = mesh.geometry.clone();
      mesh.geometry.computeBoundingBox();
      applyPlateUvs(mesh.geometry, (mesh.geometry.boundingBox?.max.z ?? 0) > 0);

      const mat = shared.clone();
      mat.map = plate;
      // the scene is lit dimly and the plate is near-black metal, so the
      // mark also lights itself rather than relying on the key light
      mat.emissiveMap = plate;
      mat.emissive = new THREE.Color(0xffffff);
      mat.emissiveIntensity = 0.55;
      mat.metalness = 0.1;
      mat.roughness = 0.55;
      mat.envMapIntensity = 1.1;
      mat.needsUpdate = true;
      mesh.material = mat;
      return;
    }

    shared.envMapIntensity = 1.1;
    // The transmission pass (real glass) is the priciest thing this scene
    // does — on weaker devices it becomes plain translucent glass instead.
    if ("transmission" in shared && shared.transmission > 0 && quality < 0.6) {
      shared.transmission = 0;
      shared.transparent = true;
      shared.opacity = 0.3;
    }
  });

  const box = new THREE.Box3().setFromObject(scene);
  const rawCenter = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const normalize = Math.max(size.x, size.z) > 1e-6 ? (TARGET_RADIUS * 2) / Math.max(size.x, size.z) : 1;

  const root = new THREE.Group();
  root.scale.setScalar(normalize);
  root.add(scene);

  return {
    root,
    center: rawCenter.multiplyScalar(normalize),
    radius: TARGET_RADIUS,
    halfExtents: size.multiplyScalar(0.5 * normalize),
  };
}

export function Car({ quality }: { quality: number }) {
  const gltf = useGLTF(MODEL_URL);

  const built = useMemo(() => prepare(gltf.scene.clone(true), quality), [gltf, quality]);

  useEffect(() => {
    slideStore.car.center.copy(built.center);
    slideStore.car.radius = built.radius;
    slideStore.car.halfExtents.copy(built.halfExtents);
    slideStore.car.ready = true;
  }, [built]);

  return <primitive object={built.root} />;
}

useGLTF.preload(MODEL_URL);
