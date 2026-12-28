"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type OrganelleName = "Nucleus" | "Mitochondrion" | "Golgi apparatus" | "Ribosomes" | "Cell membrane";
const details: Record<OrganelleName, string> = {
  Nucleus: "The control centre. DNA is stored here and gene activity is regulated.",
  Mitochondrion: "The cell's energy converter. Cellular respiration transfers energy into ATP.",
  "Golgi apparatus": "Modifies, sorts and packages proteins and lipids for transport.",
  Ribosomes: "Tiny molecular machines that assemble proteins from amino acids.",
  "Cell membrane": "A selectively permeable boundary that controls movement into and out of the cell."
};

function Mitochondrion({ position, rotation = [0, 0, 0], onSelect }: { position: [number, number, number]; rotation?: [number, number, number]; onSelect: () => void }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => { if (group.current) group.current.rotation.z += delta * 0.22; });
  return <group ref={group} position={position} rotation={rotation} onClick={(e) => { e.stopPropagation(); onSelect(); }}>
    <mesh scale={[0.72, 0.34, 0.28]} castShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshPhysicalMaterial color="#d78b58" roughness={0.32} metalness={0.08} clearcoat={0.8} />
    </mesh>
    <mesh scale={[0.58, 0.23, 0.22]} position={[0, 0, 0.08]}>
      <sphereGeometry args={[1, 28, 20]} />
      <meshStandardMaterial color="#f3c28a" roughness={0.45} />
    </mesh>
    {[ -0.32, -0.1, 0.12, 0.32 ].map((x) => <mesh key={x} position={[x, Math.sin(x * 8) * 0.1, 0.205]} rotation={[0, 0, x * 1.5]}>
      <torusGeometry args={[0.12, 0.025, 8, 24, Math.PI * 1.4]} />
      <meshStandardMaterial color="#8e4d3e" roughness={0.55} />
    </mesh>)}
  </group>;
}

function CellModel({ selected, setSelected }: { selected: OrganelleName; setSelected: (v: OrganelleName) => void }) {
  const cell = useRef<THREE.Group>(null);
  const nucleus = useRef<THREE.Mesh>(null);
  const ribosomes = useMemo(() => Array.from({ length: 42 }, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / 42);
    const theta = Math.sqrt(42 * Math.PI) * phi;
    return [Math.cos(theta) * Math.sin(phi) * 1.52, Math.sin(theta) * Math.sin(phi) * 1.1, Math.cos(phi) * 0.92] as [number, number, number];
  }), []);
  useFrame((state, delta) => {
    if (cell.current) cell.current.rotation.y += delta * 0.055;
    if (nucleus.current) nucleus.current.rotation.y += delta * 0.12;
  });
  const pick = (name: OrganelleName) => setSelected(name);
  return <group ref={cell} rotation={[0.08, -0.25, -0.08]} scale={1.08}>
    <mesh onClick={(e) => { e.stopPropagation(); pick("Cell membrane"); }} scale={[1.8, 1.3, 1.12]}>
      <sphereGeometry args={[1, 72, 56]} />
      <meshPhysicalMaterial color="#72c9a1" transparent opacity={0.17} roughness={0.18} metalness={0.05} transmission={0.25} thickness={0.35} side={THREE.DoubleSide} />
    </mesh>
    <mesh scale={[1.79, 1.29, 1.11]}>
      <sphereGeometry args={[1, 64, 48]} />
      <meshBasicMaterial color="#9be5bd" wireframe transparent opacity={0.11} />
    </mesh>
    <mesh ref={nucleus} position={[-0.25, 0.12, 0.12]} onClick={(e) => { e.stopPropagation(); pick("Nucleus"); }}>
      <sphereGeometry args={[0.57, 48, 40]} />
      <meshPhysicalMaterial color="#6688cf" roughness={0.24} metalness={0.12} clearcoat={1} />
      <mesh position={[0.18, -0.06, 0.39]}>
        <sphereGeometry args={[0.19, 28, 24]} />
        <meshStandardMaterial color="#d6a7e8" roughness={0.38} />
      </mesh>
      <Html position={[0, 0.73, 0]} center distanceFactor={7} style={{ pointerEvents: "none" }}><span className="cell-3d-tag">NUCLEUS</span></Html>
    </mesh>
    <Mitochondrion position={[0.82, 0.48, 0.18]} rotation={[0.2, 0.3, 0.5]} onSelect={() => pick("Mitochondrion")} />
    <Mitochondrion position={[-0.95, -0.5, 0.15]} rotation={[0.5, 0.2, -0.65]} onSelect={() => pick("Mitochondrion")} />
    <group position={[0.22, -0.65, 0.16]} onClick={(e) => { e.stopPropagation(); pick("Golgi apparatus"); }}>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, i * 0.105, 0]} scale={[0.55 - i * 0.055, 0.09, 0.18]} rotation={[0, 0, -0.12]}>
        <torusGeometry args={[0.42, 0.075, 12, 48, Math.PI * 1.65]} />
        <meshStandardMaterial color={i % 2 ? "#e7a76d" : "#f1c28a"} roughness={0.38} />
      </mesh>)}
    </group>
    {ribosomes.map((p, i) => <mesh key={i} position={p} scale={i % 4 === 0 ? 0.045 : 0.026} onClick={(e) => { e.stopPropagation(); pick("Ribosomes"); }}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color={i % 3 === 0 ? "#f2d58b" : "#d6e9bd"} roughness={0.55} />
    </mesh>)}
    <mesh position={[0.05, 0.84, -0.22]} onClick={(e) => { e.stopPropagation(); pick("Ribosomes"); }}>
      <sphereGeometry args={[0.1, 16, 12]} /><meshStandardMaterial color="#f3d58b" />
    </mesh>
    <Html position={[1.18, 0.93, 0.2]} center distanceFactor={7} style={{ pointerEvents: "none" }}><span className="cell-3d-tag warm">MITOCHONDRION</span></Html>
    <Html position={[0.45, -1.02, 0.18]} center distanceFactor={7} style={{ pointerEvents: "none" }}><span className="cell-3d-tag warm">GOLGI</span></Html>
  </group>;
}

export default function CellUniverse() {
  const [selected, setSelected] = useState<OrganelleName>("Nucleus");
  return <div className="hero-art cell-universe" aria-label="Interactive real-time 3D animal cell model">
    <div className="cell-universe-kicker"><span className="live-dot"/> LIVE 3D SPECIMEN <span>ANIMAL CELL / MODEL 001</span></div>
    <div className="cell-canvas">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 5.2], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#f4f8f3"]} />
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff2d8" castShadow />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#7ed6b0" />
        <pointLight position={[2, 2, -3]} intensity={1.1} color="#8eabed" />
        <Suspense fallback={null}>
          <Stars radius={30} depth={20} count={260} factor={2} saturation={0} fade speed={0.25} />
          <CellModel selected={selected} setSelected={setSelected} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={3.6} maxDistance={7.2} rotateSpeed={0.65} zoomSpeed={0.7} />
      </Canvas>
    </div>
    <div className="cell-universe-hud">
      <div className="cell-hud-copy"><span>SELECTED STRUCTURE</span><strong>{selected}</strong><p>{details[selected]}</p></div>
      <div className="cell-hud-actions">
        {(["Nucleus", "Mitochondrion", "Golgi apparatus", "Ribosomes", "Cell membrane"] as OrganelleName[]).map((name) =>
          <button type="button" key={name} className={selected === name ? "active" : ""} onClick={() => setSelected(name)}>{name === "Mitochondrion" ? "Mitochondria" : name === "Golgi apparatus" ? "Golgi" : name === "Cell membrane" ? "Membrane" : name}</button>
        )}
      </div>
    </div>
    <div className="cell-universe-footer"><span>DRAG TO ROTATE</span><span>SCROLL TO ZOOM</span><span>SELECT AN ORGANELLE</span></div>
  </div>;
}
