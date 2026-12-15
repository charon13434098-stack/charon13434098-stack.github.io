"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { ThemeMode } from "@/context/ArchiveContext";
import {
  createCelestialGlobeTextures,
  createEngravedBrassBandTextures,
  createRadialAnnularDialTexture,
} from "@/lib/horologyTextures";
import { soundEngine } from "@/lib/sound";

export interface AstrolabeAnchor {
  id: string;
  code: string;
  zh: string;
  jp: string;
  en: string;
  dialAngleDeg: number;
  stage: {
    cameraPos: [number, number, number];
    cameraLookAt: [number, number, number];
    fov: number;
    rigPos: [number, number, number];
    rigRot: [number, number, number];
    panelSide: "left" | "right";
  };
}

export const ASTROLABE_ANCHORS: AstrolabeAnchor[] = [
  {
    id: "resume",
    code: "01",
    zh: "履历总览",
    jp: "経歴マップ",
    en: "RESUME",
    dialAngleDeg: 142,
    stage: {
      cameraPos: [-2.85, 2.15, 4.75],
      cameraLookAt: [-0.8, 0.2, 0.05],
      fov: 34,
      rigPos: [-1.55, -0.1, 0.2],
      rigRot: [0.36, 0.68, -0.12],
      panelSide: "right",
    },
  },
  {
    id: "sector-zero",
    code: "02",
    zh: "社媒增长",
    jp: "SNS運用",
    en: "SECTOR ZERO",
    dialAngleDeg: 38,
    stage: {
      cameraPos: [3.1, 1.75, 4.8],
      cameraLookAt: [0.8, 0.15, 0.1],
      fov: 34,
      rigPos: [1.55, -0.08, 0.18],
      rigRot: [0.22, -0.78, 0.14],
      panelSide: "left",
    },
  },
  {
    id: "ship-pm",
    code: "03",
    zh: "用户与A/B",
    jp: "調査・A/B",
    en: "SHIP PM",
    dialAngleDeg: -26,
    stage: {
      cameraPos: [2.75, -1.9, 4.85],
      cameraLookAt: [0.75, -0.2, 0.1],
      fov: 35,
      rigPos: [1.45, 0.18, 0.15],
      rigRot: [-0.42, -0.72, -0.18],
      panelSide: "left",
    },
  },
  {
    id: "yeke-bowl",
    code: "04",
    zh: "独立产品",
    jp: "個人開発",
    en: "YEKE BOWL",
    dialAngleDeg: -90,
    stage: {
      cameraPos: [0.55, -2.65, 4.65],
      cameraLookAt: [-0.7, -0.35, 0.1],
      fov: 34,
      rigPos: [-1.35, 0.3, 0.2],
      rigRot: [-0.56, 0.26, 0.08],
      panelSide: "right",
    },
  },
  {
    id: "profile",
    code: "05",
    zh: "工具联络",
    jp: "スキル・連絡",
    en: "CONTACT",
    dialAngleDeg: -154,
    stage: {
      cameraPos: [-3.15, -1.55, 4.85],
      cameraLookAt: [-0.8, -0.1, 0.1],
      fov: 35,
      rigPos: [-1.45, 0.15, 0.18],
      rigRot: [-0.32, 0.88, 0.18],
      panelSide: "right",
    },
  },
];

export interface ProjectedAnchor {
  id: string;
  x: number; // outward rim %
  y: number;
  side: "left" | "right";
  opacity: number;
}

interface AstrolabeProps {
  theme: ThemeMode;
  scrollProgressRef: React.MutableRefObject<number>;
  hoveredAnchorId: string | null;
  focusedAnchorId: string | null;
  onHoverAnchor: (id: string | null) => void;
  onSelectAnchor: (id: string) => void;
  onProjectAnchors: (positions: ProjectedAnchor[]) => void;
  inView: boolean;
}

function createLatheMachinedRingGeometry(
  outerR: number,
  innerR: number,
  thickness: number,
  segments = 192
) {
  const h = thickness / 2;
  const ch = Math.min(0.024, thickness * 0.22);
  const step = 0.025;

  const pts = [
    new THREE.Vector2(innerR, -h + ch),
    new THREE.Vector2(innerR + ch, -h),
    new THREE.Vector2(innerR + step, -h),
    new THREE.Vector2(innerR + step + 0.01, -h + 0.008),
    new THREE.Vector2(outerR - step - 0.01, -h + 0.008),
    new THREE.Vector2(outerR - step, -h),
    new THREE.Vector2(outerR - ch, -h),
    new THREE.Vector2(outerR, -h + ch),
    new THREE.Vector2(outerR, h - ch),
    new THREE.Vector2(outerR - ch, h),
    new THREE.Vector2(outerR - step, h),
    new THREE.Vector2(outerR - step - 0.01, h - 0.008),
    new THREE.Vector2(innerR + step + 0.01, h - 0.008),
    new THREE.Vector2(innerR + step, h),
    new THREE.Vector2(innerR + ch, h),
    new THREE.Vector2(innerR, h - ch),
    new THREE.Vector2(innerR, -h + ch),
  ];

  const geo = new THREE.LatheGeometry(pts, segments);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, x / (outerR * 2) + 0.5, y / (outerR * 2) + 0.5);
  }
  uv.needsUpdate = true;
  return geo;
}

/** Larger sculpted flush watchmaker jewel bezel inlaid cleanly into the dial ring */
function createFlushJewelCollarGeometry() {
  const pts = [
    new THREE.Vector2(0.095, 0),
    new THREE.Vector2(0.165, 0),
    new THREE.Vector2(0.178, 0.022),
    new THREE.Vector2(0.155, 0.048),
    new THREE.Vector2(0.115, 0.048),
    new THREE.Vector2(0.102, 0.02),
    new THREE.Vector2(0.095, 0),
  ];
  const geo = new THREE.LatheGeometry(pts, 72);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/** Ultra-fine Swiss Tourbillon Clockwork Gear built to sit INSIDE the split star-atlas globe */
function createTourbillonRingGearGeometry(outerR: number, teeth: number, spokes = 6) {
  const shape = new THREE.Shape();
  const rootR = outerR * 0.91;
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.22) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.48) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.72) / teeth) * Math.PI * 2;
    if (i === 0) shape.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    else shape.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
  }
  shape.closePath();

  const innerRim = outerR * 0.8;
  const hubR = outerR * 0.22;
  for (let s = 0; s < spokes; s++) {
    const start = (s / spokes) * Math.PI * 2 + 0.1;
    const end = ((s + 1) / spokes) * Math.PI * 2 - 0.1;
    const cutout = new THREE.Path();
    cutout.absarc(0, 0, innerRim, start, end, false);
    cutout.absarc(0, 0, hubR, end, start, true);
    cutout.closePath();
    shape.holes.push(cutout);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createVernierPointerGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 2.32);
  s.lineTo(0.052, 1.55);
  s.lineTo(0.02, 0.2);
  s.lineTo(0.042, -1.65);
  s.lineTo(0, -2.18);
  s.lineTo(-0.042, -1.65);
  s.lineTo(-0.02, 0.2);
  s.lineTo(-0.052, 1.55);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.003,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * PROMINENT FLUSH ON-DIAL JEWEL ANCHOR
 * Larger scale + dual concentric expanding ripple waves + spinning 4-prong reticle + diamond crystal!
 */
function FlushDialJewelAnchor({
  angleDeg,
  index,
  collarGeo,
  isHovered,
  isFocused,
  theme,
  nodeRef,
  outwardRef,
  onHover,
  onClick,
}: {
  angleDeg: number;
  index: number;
  collarGeo: THREE.BufferGeometry;
  isHovered: boolean;
  isFocused: boolean;
  theme: ThemeMode;
  nodeRef: (el: THREE.Group | null) => void;
  outwardRef: (el: THREE.Object3D | null) => void;
  onHover: (hovering: boolean) => void;
  onClick: () => void;
}) {
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const reticleRef = useRef<THREE.Group>(null);
  const gemRef = useRef<THREE.Mesh>(null);

  const rad = THREE.MathUtils.degToRad(angleDeg);
  const r = 2.56;
  const x = Math.cos(rad) * r;
  const y = Math.sin(rad) * r;

  // Outward anchor tip point strictly outside outer ring edge (r = 2.84) so label NEVER crosses inside!
  const outX = Math.cos(rad) * 2.86;
  const outY = Math.sin(rad) * 2.86;

  const active = isHovered || isFocused;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime + index * 0.55;

    // Continuous living astrolabe sonar pulse waves right on the dial!
    const cycle1 = (t * (active ? 0.95 : 0.48)) % 1;
    const cycle2 = ((t * (active ? 0.95 : 0.48)) + 0.5) % 1;

    if (pulse1Ref.current) {
      const s1 = 1 + cycle1 * (active ? 1.45 : 0.95);
      pulse1Ref.current.scale.setScalar(s1);
      const mat = pulse1Ref.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle1) * (active ? 0.85 : 0.42);
    }
    if (pulse2Ref.current) {
      const s2 = 1 + cycle2 * (active ? 1.45 : 0.95);
      pulse2Ref.current.scale.setScalar(s2);
      const mat = pulse2Ref.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle2) * (active ? 0.85 : 0.42);
    }
    if (reticleRef.current) {
      reticleRef.current.rotation.z += dt * (active ? 1.6 : 0.35);
      const rs = THREE.MathUtils.lerp(reticleRef.current.scale.x, active ? 1.24 : 1.0, dt * 8);
      reticleRef.current.scale.setScalar(rs);
    }
    if (gemRef.current) {
      gemRef.current.rotation.z -= dt * (active ? 2.0 : 0.5);
      const gs = THREE.MathUtils.lerp(gemRef.current.scale.x, active ? 1.32 : 1.0, dt * 8);
      gemRef.current.scale.setScalar(gs);
    }
  });

  const accentHex = theme === "dark" ? "#EAD7B2" : "#8C2D23";

  return (
    <>
      <object3D ref={outwardRef} position={[outX, outY, 0.07]} />
      <group
        ref={nodeRef}
        position={[x, y, 0.066]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          soundEngine.playWatchTick(0.85);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playBrassChime();
          onClick();
        }}
      >
        <mesh visible={false}>
          <circleGeometry args={[0.3, 24]} />
          <meshBasicMaterial />
        </mesh>

        {/* Flush Sculpted Jewel Bezel Collar */}
        <mesh geometry={collarGeo}>
          <meshStandardMaterial
            color={active ? accentHex : "#E0CBA4"}
            metalness={theme === "dark" ? 0.92 : 0.65}
            roughness={0.16}
          />
        </mesh>

        {/* Dual Expanding Beacon Pulse Waves */}
        <mesh ref={pulse1Ref} position={[0, 0, 0.012]}>
          <ringGeometry args={[0.17, 0.192, 48]} />
          <meshBasicMaterial color={accentHex} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse2Ref} position={[0, 0, 0.012]}>
          <ringGeometry args={[0.17, 0.192, 48]} />
          <meshBasicMaterial color={accentHex} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>

        {/* Rotating 4-Prong Watchmaker Crosshair Reticle */}
        <group ref={reticleRef} position={[0, 0, 0.025]}>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
            <mesh key={i} position={[Math.cos(a) * 0.21, Math.sin(a) * 0.21, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.055, 0.014, 0.014]} />
              <meshStandardMaterial color={accentHex} metalness={0.9} roughness={0.18} />
            </mesh>
          ))}
        </group>

        {/* Larger Luminous Diamond-Cut Crystal Core */}
        <mesh ref={gemRef} position={[0, 0, 0.045]}>
          <octahedronGeometry args={[0.098, 0]} />
          <meshPhysicalMaterial
            color={theme === "dark" ? "#FFF9EE" : "#FAF0E6"}
            emissive={accentHex}
            emissiveIntensity={active ? 1.65 : theme === "dark" ? 0.78 : 0.42}
            metalness={0.08}
            roughness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.03}
          />
        </mesh>
      </group>
    </>
  );
}

function AstrolabeRig({
  theme,
  scrollProgressRef,
  hoveredAnchorId,
  focusedAnchorId,
  onHoverAnchor,
  onSelectAnchor,
  onProjectAnchors,
}: Omit<AstrolabeProps, "inView">) {
  const { camera, scene } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const outerMeridianRef = useRef<THREE.Group>(null);
  const equatorialRef = useRef<THREE.Group>(null);
  const gunmetalColureRef = useRef<THREE.Group>(null);
  const champagneBandRef = useRef<THREE.Group>(null);
  const pointerNeedleRef = useRef<THREE.Mesh>(null);

  // SPLIT-HEMISPHERE MECHANICAL STAR-CORE REFS (Cracks open on scroll to reveal hidden Swiss clockwork!)
  const globeGroupRef = useRef<THREE.Group>(null);
  const upperHemiRef = useRef<THREE.Group>(null);
  const lowerHemiRef = useRef<THREE.Group>(null);
  const innerClockworkRef = useRef<THREE.Group>(null);
  const coreGearARef = useRef<THREE.Mesh>(null);
  const coreGearBRef = useRef<THREE.Mesh>(null);
  const coreGearCRef = useRef<THREE.Mesh>(null);
  const coreHeartRef = useRef<THREE.Mesh>(null);

  const rivetsRef = useRef<THREE.InstancedMesh>(null);
  const anchorNodeRefs = useRef<(THREE.Group | null)[]>([]);
  const outwardNodeRefs = useRef<(THREE.Object3D | null)[]>([]);

  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const platMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const champMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const colureMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const dialAngleAcc = useRef(0);
  const projVec = useMemo(() => new THREE.Vector3(), []);
  const centerVec = useMemo(() => new THREE.Vector3(), []);
  const lookAtCurrent = useRef(new THREE.Vector3(0, 0, 0));
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);

  // Theme-agnostic textures built ONCE (Zero stutter!)
  const radialPlatTex = useMemo(() => createRadialAnnularDialTexture("degrees", "platinum"), []);
  const radialChampTex = useMemo(() => createRadialAnnularDialTexture("branches", "champagne"), []);
  const gunmetalBandTex = useMemo(() => createEngravedBrassBandTextures("gunmetal"), []);
  const champagneBandTex = useMemo(() => createEngravedBrassBandTextures("champagne"), []);
  const globeTex = useMemo(() => createCelestialGlobeTextures(), []);

  const outerMeridianGeo = useMemo(() => createLatheMachinedRingGeometry(2.74, 2.38, 0.13, 192), []);
  const equatorialGeo = useMemo(() => createLatheMachinedRingGeometry(2.56, 2.24, 0.11, 192), []);
  const gunmetalColureGeo = useMemo(() => createLatheMachinedRingGeometry(2.24, 1.98, 0.12, 192), []);
  const collarGeo = useMemo(() => createFlushJewelCollarGeometry(), []);
  const pointerGeo = useMemo(() => createVernierPointerGeometry(), []);

  // 3 Concentric Precision Tourbillon Gears Hidden INSIDE the Star-Atlas Globe!
  const coreGearGeoA = useMemo(() => createTourbillonRingGearGeometry(0.74, 60, 6), []);
  const coreGearGeoB = useMemo(() => createTourbillonRingGearGeometry(0.58, 42, 6), []);
  const coreGearGeoC = useMemo(() => createTourbillonRingGearGeometry(0.4, 28, 5), []);

  useEffect(() => {
    return () => {
      radialPlatTex.dispose();
      radialChampTex.dispose();
      gunmetalBandTex.dispose();
      champagneBandTex.dispose();
      globeTex.dispose();
      outerMeridianGeo.dispose();
      equatorialGeo.dispose();
      gunmetalColureGeo.dispose();
      collarGeo.dispose();
      pointerGeo.dispose();
      coreGearGeoA.dispose();
      coreGearGeoB.dispose();
      coreGearGeoC.dispose();
    };
  }, [
    radialPlatTex,
    radialChampTex,
    gunmetalBandTex,
    champagneBandTex,
    globeTex,
    outerMeridianGeo,
    equatorialGeo,
    gunmetalColureGeo,
    collarGeo,
    pointerGeo,
    coreGearGeoA,
    coreGearGeoB,
    coreGearGeoC,
  ]);

  useEffect(() => {
    if (!rivetsRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r = 2.68;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.066);
      dummy.rotation.set(Math.PI / 2, 0, a);
      dummy.updateMatrix();
      rivetsRef.current.setMatrixAt(i, dummy.matrix);
    }
    rivetsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const darkColureCol = useMemo(() => new THREE.Color("#222832"), []);
  const lightColureCol = useMemo(() => new THREE.Color("#9AA0AA"), []);

  const focusedAnchor = useMemo(
    () => ASTROLABE_ANCHORS.find((a) => a.id === focusedAnchorId) ?? null,
    [focusedAnchorId]
  );
  const hoveredAnchor = useMemo(
    () => ASTROLABE_ANCHORS.find((a) => a.id === hoveredAnchorId) ?? null,
    [hoveredAnchorId]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const dt = Math.min(delta, 0.05);
    const smooth = 1 - Math.exp(-4.0 * dt);
    const isLight = theme === "light";

    // Transparent canvas lets the deep architectural museum backdrop breathe cleanly behind the 3D sculpture!
    if (scene.background !== null) {
      scene.background = null;
    }

    scene.environmentIntensity = THREE.MathUtils.lerp(
      scene.environmentIntensity ?? 1,
      isLight ? 2.2 : 1.08,
      dt * 6
    );
    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        hemiRef.current.intensity,
        isLight ? 2.5 : 0.35,
        dt * 6
      );
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        isLight ? 3.2 : 2.1,
        dt * 6
      );
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(
        fillLightRef.current.intensity,
        isLight ? 1.9 : 0.65,
        dt * 6
      );
    }
    if (platMatRef.current) {
      platMatRef.current.metalness = THREE.MathUtils.lerp(
        platMatRef.current.metalness,
        isLight ? 0.56 : 0.92,
        dt * 6
      );
    }
    if (champMatRef.current) {
      champMatRef.current.metalness = THREE.MathUtils.lerp(
        champMatRef.current.metalness,
        isLight ? 0.55 : 0.9,
        dt * 6
      );
    }
    if (colureMatRef.current) {
      colureMatRef.current.color.lerp(isLight ? lightColureCol : darkColureCol, dt * 6);
      colureMatRef.current.metalness = THREE.MathUtils.lerp(
        colureMatRef.current.metalness,
        isLight ? 0.52 : 0.86,
        dt * 6
      );
    }

    // === CINEMATIC 3D CAMERA & WHOLE ASTROLABE TRANSITION ===
    let camX = 0;
    let camY = 0;
    let camZ = 10.5;
    let lookX = 0;
    let lookY = 0;
    let lookZ = 0;
    let targetFov = 40;

    let rigX = 0; // Perfectly centered architectural symmetry!
    let rigY = 0;
    let rigZ = 0;
    let rigRotX = 0.14;
    let rigRotY = 0.16;
    let rigRotZ = 0;

    if (focusedAnchor && p < 0.15) {
      const s = focusedAnchor.stage;
      camX = s.cameraPos[0] + state.pointer.x * 0.24;
      camY = s.cameraPos[1] + state.pointer.y * 0.18;
      camZ = s.cameraPos[2];
      lookX = s.cameraLookAt[0];
      lookY = s.cameraLookAt[1];
      lookZ = s.cameraLookAt[2];
      targetFov = s.fov;

      rigX = s.rigPos[0];
      rigY = s.rigPos[1] + Math.sin(t * 0.8) * 0.03;
      rigZ = s.rigPos[2];
      rigRotX = s.rigRot[0] - state.pointer.y * 0.05;
      rigRotY = s.rigRot[1] + state.pointer.x * 0.07;
      rigRotZ = s.rigRot[2];
    } else {
      const mouseX = state.pointer.x * 0.36;
      const mouseY = state.pointer.y * 0.22;
      camX = mouseX * (1 - p * 0.5);
      camY = THREE.MathUtils.lerp(0, -0.18, p) + mouseY * (1 - p * 0.5);
      camZ = THREE.MathUtils.lerp(10.5, 1.85, p);
      lookZ = -p * 2.4;
      targetFov = THREE.MathUtils.lerp(40, 54, p);

      rigX = 0;
      const hoverRad = hoveredAnchor ? THREE.MathUtils.degToRad(hoveredAnchor.dialAngleDeg) : 0;
      const hoverBiasY = hoveredAnchor ? Math.cos(hoverRad) * 0.14 : 0;
      const hoverBiasX = hoveredAnchor ? -Math.sin(hoverRad) * 0.11 : 0;

      rigRotX = 0.14 + hoverBiasX - state.pointer.y * 0.1 + p * 0.2;
      rigRotY = 0.16 + hoverBiasY + state.pointer.x * 0.15 + Math.sin(t * 0.16) * 0.06 + p * 0.45;
      rigRotZ = Math.sin(t * 0.12) * 0.02;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, smooth);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, smooth);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, smooth);

    lookAtTarget.set(lookX, lookY, lookZ);
    lookAtCurrent.current.lerp(lookAtTarget, smooth);
    camera.lookAt(lookAtCurrent.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.lerp(camera.fov, targetFov, smooth);
      if (Math.abs(nextFov - camera.fov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, rigX, smooth);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, rigY, smooth);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, rigZ, smooth);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, rigRotX, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, rigRotY, smooth);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, rigRotZ, smooth);
      rootRef.current.updateMatrixWorld(true);
    }

    // Gentle dial rotation (pauses when hovered/focused for crisp aiming)
    if (!hoveredAnchor && !focusedAnchor) {
      dialAngleAcc.current += dt * 0.012;
    }
    if (outerMeridianRef.current) {
      outerMeridianRef.current.rotation.z = dialAngleAcc.current + p * 0.85;
      outerMeridianRef.current.scale.setScalar(1 + p * 0.52);
    }
    if (equatorialRef.current) {
      equatorialRef.current.rotation.y = -t * 0.055 - p * 0.85;
      equatorialRef.current.scale.setScalar(1 + p * 0.42);
    }
    if (gunmetalColureRef.current) {
      gunmetalColureRef.current.rotation.y = t * 0.08 + 0.55;
      gunmetalColureRef.current.scale.setScalar(1 + p * 0.34);
    }
    if (champagneBandRef.current) {
      champagneBandRef.current.rotation.y = -t * 0.1;
      champagneBandRef.current.scale.setScalar(1 + p * 0.28);
    }
    if (pointerNeedleRef.current) {
      pointerNeedleRef.current.rotation.z = -t * 0.12 - (focusedAnchor ? 0.5 : 0);
    }

    // === SPLIT-HEMISPHERE STAR-CORE + HIDDEN SWISS TOURBILLON REVEAL ON SCROLL! ===
    const splitAmount = THREE.MathUtils.smoothstep(p, 0.06, 0.85);
    const focusPeek = focusedAnchor ? 0.16 : 0; // Subtle mechanical crack peek even when focusing an anchor!
    const openGap = Math.max(splitAmount * 1.15, focusPeek);

    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y = t * 0.12;
    }
    if (upperHemiRef.current) {
      upperHemiRef.current.position.y = THREE.MathUtils.lerp(upperHemiRef.current.position.y, openGap, smooth);
      upperHemiRef.current.rotation.z = THREE.MathUtils.lerp(upperHemiRef.current.rotation.z, openGap * 0.22, smooth);
    }
    if (lowerHemiRef.current) {
      lowerHemiRef.current.position.y = THREE.MathUtils.lerp(lowerHemiRef.current.position.y, -openGap, smooth);
      lowerHemiRef.current.rotation.z = THREE.MathUtils.lerp(lowerHemiRef.current.rotation.z, -openGap * 0.22, smooth);
    }

    // Inner Tourbillon Clockwork expands & spins faster as the hemispheres split open on scroll!
    const gearSpeed = 1 + splitAmount * 3.2 + (focusedAnchor ? 1.1 : 0);
    if (innerClockworkRef.current) {
      const targetS = 1 + splitAmount * 0.72 + (focusedAnchor ? 0.08 : 0);
      const nextS = THREE.MathUtils.lerp(innerClockworkRef.current.scale.x, targetS, smooth);
      innerClockworkRef.current.scale.setScalar(nextS);
    }
    if (coreGearARef.current) coreGearARef.current.rotation.z += dt * 0.28 * gearSpeed;
    if (coreGearBRef.current) coreGearBRef.current.rotation.z -= dt * 0.44 * gearSpeed;
    if (coreGearCRef.current) coreGearCRef.current.rotation.z += dt * 0.68 * gearSpeed;
    if (coreHeartRef.current) {
      coreHeartRef.current.rotation.y += dt * 0.9 * gearSpeed;
      coreHeartRef.current.rotation.x += dt * 0.5 * gearSpeed;
    }

    // === CLIP-PROOF ALWAYS-OUTWARD RADIAL LABEL PROJECTION (Never clipped by TopNav or Bottom Bar!) ===
    const calloutOpacity = focusedAnchor ? 0 : Math.max(0, 1 - p * 3.0);
    if (rootRef.current) {
      rootRef.current.getWorldPosition(centerVec);
      centerVec.project(camera);
    }
    const centerX = (centerVec.x * 0.5 + 0.5) * 100;

    const projected: ProjectedAnchor[] = ASTROLABE_ANCHORS.map((anchor, i) => {
      const outNode = outwardNodeRefs.current[i] ?? anchorNodeRefs.current[i];
      if (!outNode) return { id: anchor.id, x: 50, y: 50, side: "right", opacity: 0 };
      outNode.getWorldPosition(projVec);
      projVec.project(camera);
      const rawX = (projVec.x * 0.5 + 0.5) * 100;
      const rawY = (-projVec.y * 0.5 + 0.5) * 100;
      const dx = rawX - centerX;

      // Always fan strictly outward LEFT or RIGHT (never pushed up into TopNav or down into Bottom Bar!)
      const side: "left" | "right" = dx < 0 ? "left" : "right";
      // Clamp Y cleanly inside [16%, 84%] safe band strictly below TopNav/coords and above Bottom NOW Bar
      const safeY = THREE.MathUtils.clamp(rawY, 16, 84);
      // Smoothly ease X outward near the 12:00 / 6:00 apex so the horizontal leader line clears the ring cleanly
      const apexFactor = 1 - THREE.MathUtils.smoothstep(Math.abs(dx), 0, 13);
      const apexPush = (side === "left" ? -4.2 : 4.2) * apexFactor;

      return {
        id: anchor.id,
        x: THREE.MathUtils.clamp(rawX + apexPush, 12, 88),
        y: safeY,
        side,
        opacity: projVec.z < 1 ? calloutOpacity : 0,
      };
    });
    onProjectAnchors(projected);
  });

  const platinumHex = theme === "dark" ? "#D2D7E0" : "#B8BEC8";
  const champagneHex = theme === "dark" ? "#E5D2AE" : "#C5A87A";

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer form="ring" intensity={1.3} color="#F5F3EE" scale={18} position={[0, 0, 10]} />
        <Lightformer form="rect" intensity={3.2} color="#FFFFFF" scale={[11, 6, 1]} position={[2.4, 3.2, 9]} rotation={[0, -0.2, 0]} />
        <Lightformer form="rect" intensity={3.6} color="#FFF8EB" scale={[12, 2.5, 1]} position={[0, 7.2, 2.5]} rotation={[Math.PI / 2.4, 0, 0]} />
        <Lightformer form="rect" intensity={2.4} color="#EEDBB8" scale={[3.5, 10, 1]} position={[-8, 0.5, 2.5]} rotation={[0, Math.PI / 2.2, 0]} />
        <Lightformer form="rect" intensity={2.6} color="#CEE0F2" scale={[3.5, 10, 1]} position={[8, 0.5, 2]} rotation={[0, -Math.PI / 2.2, 0]} />
        <Lightformer form="ring" intensity={1.5} color="#ECE4D5" scale={8} position={[0, -6.2, 2]} rotation={[-Math.PI / 2, 0, 0]} />
      </Environment>

      <hemisphereLight ref={hemiRef} args={["#FFFFFF", "#DCD4C6", 0.35]} />
      <directionalLight ref={keyLightRef} position={[4, 7, 8]} intensity={2.1} color="#FFFBF2" />
      <directionalLight ref={fillLightRef} position={[-6, -2, 6]} intensity={0.65} color="#DCE8F5" />

      <group ref={rootRef} position={[0, 0, 0]}>
        {/* 1. OUTER PLATINUM DIAL + 5 PROMINENT PULSING INLAID JEWEL ANCHORS */}
        <group ref={outerMeridianRef}>
          <mesh geometry={outerMeridianGeo}>
            <meshStandardMaterial
              ref={platMatRef}
              map={radialPlatTex.map}
              bumpMap={radialPlatTex.bumpMap}
              bumpScale={0.018}
              roughnessMap={radialPlatTex.roughnessMap}
              metalness={0.92}
              roughness={0.24}
            />
          </mesh>

          <instancedMesh ref={rivetsRef} args={[undefined, undefined, 36]}>
            <cylinderGeometry args={[0.012, 0.012, 0.012, 6]} />
            <meshStandardMaterial color={champagneHex} metalness={0.88} roughness={0.18} />
          </instancedMesh>

          <mesh ref={pointerNeedleRef} geometry={pointerGeo} position={[0, 0, 0.08]}>
            <meshStandardMaterial color={champagneHex} metalness={0.88} roughness={0.18} />
          </mesh>

          {ASTROLABE_ANCHORS.map((anchor, idx) => (
            <FlushDialJewelAnchor
              key={anchor.id}
              angleDeg={anchor.dialAngleDeg}
              index={idx}
              collarGeo={collarGeo}
              isHovered={hoveredAnchorId === anchor.id}
              isFocused={focusedAnchorId === anchor.id}
              theme={theme}
              nodeRef={(el) => {
                anchorNodeRefs.current[idx] = el;
              }}
              outwardRef={(el) => {
                outwardNodeRefs.current[idx] = el;
              }}
              onHover={(h) => onHoverAnchor(h ? anchor.id : null)}
              onClick={() => onSelectAnchor(anchor.id)}
            />
          ))}
        </group>

        {/* 2. PALE CHAMPAGNE EQUATORIAL BRANCH RING */}
        <group ref={equatorialRef} rotation={[Math.PI / 2.2, 0, 0.12]}>
          <mesh geometry={equatorialGeo}>
            <meshStandardMaterial
              ref={champMatRef}
              map={radialChampTex.map}
              bumpMap={radialChampTex.bumpMap}
              bumpScale={0.018}
              roughnessMap={radialChampTex.roughnessMap}
              metalness={0.9}
              roughness={0.26}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[2.565, 2.565, 0.11, 192, 1, true]} />
            <meshStandardMaterial
              map={champagneBandTex.map}
              bumpMap={champagneBandTex.bumpMap}
              bumpScale={0.015}
              metalness={theme === "light" ? 0.58 : 0.9}
              roughness={0.26}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* 3. INNER MERIDIAN COLURE RING */}
        <group ref={gunmetalColureRef} rotation={[0.24, 0.58, 0.16]}>
          <mesh geometry={gunmetalColureGeo}>
            <meshStandardMaterial ref={colureMatRef} color="#222832" metalness={0.86} roughness={0.28} />
          </mesh>
          <mesh>
            <torusGeometry args={[2.24, 0.01, 16, 192]} />
            <meshStandardMaterial color={champagneHex} metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh>
            <torusGeometry args={[1.98, 0.008, 16, 192]} />
            <meshStandardMaterial color={platinumHex} metalness={0.82} roughness={0.2} />
          </mesh>
        </group>

        {/* 4. GOLD-INLAID EARTHLY BRANCHES ECLIPTIC BAND */}
        <group ref={champagneBandRef} rotation={[0.42, -0.35, -0.5]}>
          <mesh>
            <cylinderGeometry args={[1.78, 1.78, 0.21, 192, 1, true]} />
            <meshStandardMaterial
              map={gunmetalBandTex.map}
              bumpMap={gunmetalBandTex.bumpMap}
              bumpScale={0.018}
              roughnessMap={gunmetalBandTex.roughnessMap}
              metalness={theme === "light" ? 0.45 : 0.82}
              roughness={0.32}
              side={THREE.DoubleSide}
            />
          </mesh>
          {[0.108, -0.108].map((y, i) => (
            <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.78, 0.012, 14, 192]} />
              <meshStandardMaterial color={champagneHex} metalness={0.85} roughness={0.18} />
            </mesh>
          ))}
        </group>

        {/* 5. CROSS-AXIS PLATINUM SPINDLES */}
        <group>
          <mesh>
            <cylinderGeometry args={[0.01, 0.01, 4.96, 20]} />
            <meshStandardMaterial color={platinumHex} metalness={0.86} roughness={0.18} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.01, 0.01, 4.72, 20]} />
            <meshStandardMaterial color={platinumHex} metalness={0.86} roughness={0.18} />
          </mesh>
        </group>

        {/* 6. SPLIT-HEMISPHERE STAR-ATLAS GLOBE WITH HIDDEN 3-AXIS SWISS TOURBILLON CORE INSIDE!! */}
        <group ref={globeGroupRef}>
          {/* UPPER HEMISPHERE SHELL (Translucent obsidian star-chart + champagne seam lip) */}
          <group ref={upperHemiRef}>
            <mesh>
              <sphereGeometry args={[0.98, 80, 40, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial
                map={globeTex.map}
                emissive="#F4E4C4"
                emissiveMap={globeTex.emissiveMap}
                emissiveIntensity={theme === "dark" ? 1.1 : 0.55}
                roughness={0.14}
                metalness={0.18}
                transparent
                opacity={0.74}
                clearcoat={1}
                clearcoatRoughness={0.05}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Machined Champagne Equatorial Seam Flange */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.98, 0.016, 16, 128]} />
              <meshStandardMaterial color={champagneHex} metalness={0.94} roughness={0.16} />
            </mesh>
          </group>

          {/* LOWER HEMISPHERE SHELL */}
          <group ref={lowerHemiRef}>
            <mesh>
              <sphereGeometry args={[0.98, 80, 40, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
              <meshPhysicalMaterial
                map={globeTex.map}
                emissive="#F4E4C4"
                emissiveMap={globeTex.emissiveMap}
                emissiveIntensity={theme === "dark" ? 1.1 : 0.55}
                roughness={0.14}
                metalness={0.18}
                transparent
                opacity={0.74}
                clearcoat={1}
                clearcoatRoughness={0.05}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.98, 0.016, 16, 128]} />
              <meshStandardMaterial color={champagneHex} metalness={0.94} roughness={0.16} />
            </mesh>
          </group>

          {/* HIDDEN PRECISION 3-AXIS SWISS TOURBILLON CLOCKWORK INSIDE THE PLANETARIUM CORE! */}
          <group ref={innerClockworkRef}>
            {/* Equatorial 60-Tooth Champagne Crown Gear */}
            <mesh ref={coreGearARef} geometry={coreGearGeoA} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color={champagneHex} metalness={0.94} roughness={0.16} />
            </mesh>
            {/* Orthogonal 42-Tooth Platinum Escapement Ring */}
            <mesh ref={coreGearBRef} geometry={coreGearGeoB} rotation={[0.22, 0.65, 0]}>
              <meshStandardMaterial color={platinumHex} metalness={0.94} roughness={0.16} />
            </mesh>
            {/* Inner 28-Tooth Inclined Balance Wheel */}
            <mesh ref={coreGearCRef} geometry={coreGearGeoC} rotation={[-0.65, -0.4, 0.3]}>
              <meshStandardMaterial color={champagneHex} metalness={0.96} roughness={0.14} />
            </mesh>
            {/* Radiant Crystal Heart at Dead Center */}
            <mesh ref={coreHeartRef}>
              <octahedronGeometry args={[0.2, 0]} />
              <meshPhysicalMaterial
                color="#FFF8EA"
                emissive={champagneHex}
                emissiveIntensity={theme === "dark" ? 1.4 : 0.7}
                metalness={0.1}
                roughness={0.04}
                clearcoat={1}
              />
            </mesh>
            {/* Ruby Horological Center Pivot Accents */}
            {[0.46, -0.46].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]}>
                <sphereGeometry args={[0.042, 16, 16]} />
                <meshStandardMaterial color="#9B2A22" metalness={0.15} roughness={0.08} emissive="#641610" emissiveIntensity={0.8} />
              </mesh>
            ))}
          </group>
        </group>
      </group>

      <Sparkles
        count={55}
        scale={[11, 8, 9]}
        size={1.2}
        speed={0.18}
        opacity={theme === "dark" ? 0.34 : 0.25}
        color={theme === "dark" ? "#EDE4D3" : "#8C7A60"}
      />
    </>
  );
}

export default function ChronoAstrolabeScene(props: AstrolabeProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={props.inView ? "always" : "never"}
      camera={{ position: [0, 0, 10.5], fov: 40 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <AstrolabeRig
        theme={props.theme}
        scrollProgressRef={props.scrollProgressRef}
        hoveredAnchorId={props.hoveredAnchorId}
        focusedAnchorId={props.focusedAnchorId}
        onHoverAnchor={props.onHoverAnchor}
        onSelectAnchor={props.onSelectAnchor}
        onProjectAnchors={props.onProjectAnchors}
      />
    </Canvas>
  );
}
