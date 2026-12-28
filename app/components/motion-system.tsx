"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshTransmissionMaterial } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function CellModel() {
  const cell = useRef<THREE.Mesh>(null);
  const nucleus = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (cell.current) {
      cell.current.rotation.y += delta * 0.12;
      cell.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (nucleus.current) nucleus.current.rotation.y -= delta * 0.2;
    if (orbit.current) orbit.current.rotation.z += delta * 0.08;
  });
  return (
    <group>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.28}>
        <mesh ref={cell}>
          <icosahedronGeometry args={[1.42, 5]} />
          <MeshTransmissionMaterial backside thickness={0.45} roughness={0.22} transmission={0.72} ior={1.22} chromaticAberration={0.035} color="#a9d9b7" />
        </mesh>
        <mesh ref={nucleus} position={[0.08, 0.02, 0.15]}>
          <sphereGeometry args={[0.48, 48, 48]} />
          <meshPhysicalMaterial color="#5b9db2" roughness={0.24} metalness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[-0.62, 0.42, 0.35]} scale={[0.28, 0.13, 0.13]} rotation={[0.3, 0.4, 0.7]}>
          <capsuleGeometry args={[0.25, 0.5, 8, 16]} />
          <meshStandardMaterial color="#e5b77d" roughness={0.32} />
        </mesh>
        <mesh position={[0.72, -0.48, 0.15]} scale={[0.3, 0.13, 0.13]} rotation={[0.2, 0.2, -0.5]}>
          <capsuleGeometry args={[0.22, 0.45, 8, 16]} />
          <meshStandardMaterial color="#8eb9db" roughness={0.3} />
        </mesh>
      </Float>
      <group ref={orbit}>
        <mesh rotation={[Math.PI / 2.5, 0.25, 0]}>
          <torusGeometry args={[1.85, 0.008, 8, 180]} />
          <meshBasicMaterial color="#78a98a" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0.7]}>
          <torusGeometry args={[2.08, 0.006, 8, 180]} />
          <meshBasicMaterial color="#9abca4" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export function ThreeCellScene() {
  return (
    <div className="three-cell-scene" aria-label="Interactive three-dimensional cell model">
      <Canvas camera={{ position: [0, 0, 5.6], fov: 38 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.3} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-3, -2, 2]} intensity={1.3} color="#9bd8b0" />
        <CellModel />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

export default function MotionSystem() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: "power3.out", delay: 0.15
      });
      gsap.utils.toArray<HTMLElement>(".section-heading, .chapter-card, .experience-card, .study-copy, .study-visual, .trust-strip > div").forEach((el) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.75, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.to(".hero-art", {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 }
      });
      gsap.utils.toArray<HTMLElement>(".chapter-card, .experience-card").forEach((card) => {
        const move = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, { rotateY: x * 5, rotateX: -y * 5, transformPerspective: 850, duration: 0.35, ease: "power2.out" });
        };
        const reset = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.55, ease: "power3.out" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", reset);
        ScrollTrigger.addEventListener("refresh", reset);
      });
      document.querySelectorAll<HTMLElement>(".button, .text-action, .filter-button").forEach((button) => {
        const enter = () => gsap.to(button, { y: -3, scale: 1.025, duration: 0.22, ease: "power2.out" });
        const leave = () => gsap.to(button, { y: 0, scale: 1, duration: 0.3, ease: "elastic.out(1,0.55)" });
        button.addEventListener("mouseenter", enter);
        button.addEventListener("mouseleave", leave);
      });
    });
    return () => ctx.revert();
  }, []);

  return <div className="reading-progress" aria-hidden="true" />;
}
