"use client";

import { useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import { COLOURS, LEGS, SHAPES, UPHOLSTERY, type Config } from "./options";

function useWeaveTexture() {
  return useMemo(() => {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d")!;
    g.fillStyle = "#808080";
    g.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 4) {
      for (let x = 0; x < size; x += 4) {
        const v = 110 + (((x * 73856093) ^ (y * 19349663)) % 41) + ((x / 4 + y / 4) % 2 ? 25 : -25);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, y, 4, 4);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 6);
    return t;
  }, []);
}

function Sofa({ config }: { config: Config }) {
  const shape = SHAPES.find((s) => s.id === config.shape)!;
  const up = UPHOLSTERY.find((u) => u.id === config.upholstery)!;
  const colour = COLOURS.find((c) => c.id === config.colour)!;
  const legs = LEGS.find((l) => l.id === config.legs)!;
  const weave = useWeaveTexture();

  const fabric = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: colour.hex,
        roughness: up.roughness,
        sheen: up.sheen,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color(colour.hex).lerp(new THREE.Color("#ffffff"), 0.35),
        clearcoat: up.clearcoat,
        clearcoatRoughness: 0.5,
        bumpMap: up.weave ? weave : null,
        bumpScale: up.weave * 0.6,
      }),
    [colour.hex, up, weave],
  );
  const legMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: legs.hex, roughness: legs.metal ? 0.3 : 0.55, metalness: legs.metal ? 0.9 : 0 }),
    [legs],
  );

  const seatW = 0.64;
  const armW = 0.2;
  const depth = 0.92;
  const legH = 0.13;
  const baseH = 0.2;
  const n = shape.seats;
  const inner = n * seatW;
  const W = inner + armW * 2;
  const chaiseLen = 0.7;
  const chaiseIdx = shape.chaise === "left" ? 0 : shape.chaise === "right" ? n - 1 : -1;
  const seatX = (i: number) => -inner / 2 + seatW * (i + 0.5);
  const baseY = legH + baseH / 2;
  const seatY = legH + baseH + 0.085;

  const legPositions: [number, number][] = [
    [-W / 2 + 0.06, depth / 2 - 0.06],
    [W / 2 - 0.06, depth / 2 - 0.06],
    [-W / 2 + 0.06, -depth / 2 + 0.06],
    [W / 2 - 0.06, -depth / 2 + 0.06],
  ];
  if (chaiseIdx >= 0) {
    const x = seatX(chaiseIdx) + (chaiseIdx === 0 ? -seatW / 2 - armW + 0.06 : seatW / 2 + armW - 0.06);
    legPositions.push([x, depth / 2 + chaiseLen - 0.06]);
    legPositions.push([seatX(chaiseIdx) + (chaiseIdx === 0 ? seatW / 2 - 0.06 : -seatW / 2 + 0.06), depth / 2 + chaiseLen - 0.06]);
  }

  return (
    <group position={[0, 0, chaiseIdx >= 0 ? -chaiseLen / 2 : 0]}>
      {/* base */}
      <RoundedBox args={[W, baseH, depth]} radius={0.04} smoothness={4} position={[0, baseY, 0]} material={fabric} castShadow />
      {chaiseIdx >= 0 && (
        <RoundedBox
          args={[seatW + armW, baseH, chaiseLen + 0.04]}
          radius={0.04}
          smoothness={4}
          position={[seatX(chaiseIdx) + (chaiseIdx === 0 ? -armW / 2 : armW / 2), baseY, depth / 2 + chaiseLen / 2 - 0.02]}
          material={fabric}
          castShadow
        />
      )}
      {/* back frame */}
      <RoundedBox args={[W, 0.5, 0.2]} radius={0.06} smoothness={4} position={[0, legH + baseH + 0.25, -depth / 2 + 0.1]} material={fabric} castShadow />
      {/* arms */}
      {[-1, 1].map((s) => {
        const isChaiseSide = (s === -1 && chaiseIdx === 0) || (s === 1 && chaiseIdx === n - 1);
        if (isChaiseSide) return null;
        return (
          <RoundedBox key={s} args={[armW, 0.5, depth]} radius={0.07} smoothness={5} position={[s * (W / 2 - armW / 2), legH + 0.25, 0]} material={fabric} castShadow />
        );
      })}
      {/* seat cushions */}
      {Array.from({ length: n }, (_, i) => {
        const long = i === chaiseIdx;
        const len = long ? 0.7 + chaiseLen : 0.7;
        const w = long ? seatW + armW - 0.02 : seatW - 0.012;
        const x = long ? seatX(i) + (chaiseIdx === 0 ? -armW / 2 : armW / 2) : seatX(i);
        return (
          <RoundedBox key={i} args={[w, 0.17, len]} radius={0.07} smoothness={6} position={[x, seatY, 0.1 + (long ? chaiseLen / 2 : 0)]} material={fabric} castShadow />
        );
      })}
      {/* back cushions */}
      {Array.from({ length: n }, (_, i) => (
        <RoundedBox
          key={i}
          args={[seatW - 0.02, 0.44, 0.2]}
          radius={0.08}
          smoothness={6}
          position={[seatX(i), seatY + 0.27, -depth / 2 + 0.27]}
          rotation={[-0.16, 0, 0]}
          material={fabric}
          castShadow
        />
      ))}
      {/* legs */}
      {legPositions.map(([x, z], i) =>
        legs.metal ? (
          <mesh key={i} position={[x, legH / 2, z]} material={legMat} castShadow>
            <cylinderGeometry args={[0.012, 0.012, legH, 16]} />
          </mesh>
        ) : (
          <mesh key={i} position={[x, legH / 2, z]} material={legMat} castShadow>
            <cylinderGeometry args={[0.024, 0.016, legH, 20]} />
          </mesh>
        ),
      )}
    </group>
  );
}

export default function SofaScene({ config, interactive = true }: { config: Config; interactive?: boolean }) {
  const [spin, setSpin] = useState(true);
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [2.6, 1.5, 3.2], fov: 38 }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
      <color attach="background" args={["#efe9df"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 3]} intensity={1.6} castShadow shadow-mapSize={[2048, 2048]} />
      <Environment resolution={256}>
        <Lightformer intensity={2} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer intensity={1.2} position={[-4, 1.5, 2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer intensity={0.8} position={[4, 1.5, -2]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer intensity={0.6} color="#f4e6d0" position={[0, 1, 5]} scale={[6, 2, 1]} />
      </Environment>
      <Sofa config={config} />
      <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={8} blur={2.4} far={2} resolution={1024} />
      <OrbitControls
        makeDefault
        enabled={interactive}
        enableZoom={interactive}
        target={[0, 0.4, 0]}
        enablePan={false}
        minDistance={2.2}
        maxDistance={6}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={spin}
        onStart={() => setSpin(false)}
        autoRotateSpeed={interactive ? 0.6 : 1.2}
        enableDamping
      />
    </Canvas>
  );
}
