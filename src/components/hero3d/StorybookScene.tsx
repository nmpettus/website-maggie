import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/** Scroll progress 0..1 over the first viewport, written outside React. */
const scroll = { p: 0 };

function pageTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 320;
  const g = c.getContext("2d")!;
  g.fillStyle = "#FFF8E8"; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#E9DCC0";
  for (let y = 40; y < 300; y += 22) g.fillRect(28, y, 200 - (y % 3) * 30, 5);
  return new THREE.CanvasTexture(c);
}

function Book() {
  const left = useRef<THREE.Group>(null!);
  const right = useRef<THREE.Group>(null!);
  const tex = useMemo(pageTexture, []);
  useFrame(() => {
    const open = 0.35 + scroll.p * 0.35; // radians from flat
    left.current.rotation.y = -open;
    right.current.rotation.y = open;
  });
  const half = (side: 1 | -1) => (
    <group position={[0, 0, 0]}>
      <mesh position={[side * 1.05, 0, -0.04]} castShadow>
        <boxGeometry args={[2.2, 2.8, 0.08]} />
        <meshStandardMaterial color="#1E3A8A" roughness={0.6} />
      </mesh>
      <mesh position={[side * 1.0, 0, 0.06]}>
        <boxGeometry args={[2.0, 2.65, 0.14]} />
        <meshStandardMaterial map={tex} color="#FFFFFF" roughness={0.9} />
      </mesh>
    </group>
  );
  return (
    <group rotation={[-0.35, 0, 0]}>
      <group ref={left}>{half(-1)}</group>
      <group ref={right}>{half(1)}</group>
      <pointLight position={[0, 0, 0.8]} intensity={3} distance={4} color="#FBBF24" />
    </group>
  );
}

function Cross() {
  return (
    <group>
      <mesh><boxGeometry args={[0.18, 0.9, 0.12]} /><meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={0.6} metalness={0.4} roughness={0.3} /></mesh>
      <mesh position={[0, 0.15, 0]}><boxGeometry args={[0.6, 0.16, 0.12]} /><meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={0.6} metalness={0.4} roughness={0.3} /></mesh>
    </group>
  );
}

function Ark() {
  return (
    <group scale={0.55}>
      <mesh><boxGeometry args={[1.4, 0.35, 0.6]} /><meshStandardMaterial color="#92400E" roughness={0.8} /></mesh>
      <mesh position={[0, 0.32, 0]}><boxGeometry args={[0.8, 0.3, 0.45]} /><meshStandardMaterial color="#B45309" roughness={0.8} /></mesh>
      <mesh position={[0, 0.55, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.45, 0.45, 0.5]} /><meshStandardMaterial color="#DC2626" roughness={0.7} /></mesh>
    </group>
  );
}

function Robot() {
  return (
    <group scale={0.5}>
      <mesh><boxGeometry args={[0.8, 0.7, 0.6]} /><meshStandardMaterial color="#E0F2FE" metalness={0.3} roughness={0.35} /></mesh>
      <mesh position={[-0.18, 0.08, 0.31]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={1} /></mesh>
      <mesh position={[0.18, 0.08, 0.31]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={1} /></mesh>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.03, 0.03, 0.3]} /><meshStandardMaterial color="#64748B" /></mesh>
      <mesh position={[0, 0.68, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={1} /></mesh>
    </group>
  );
}

function Star({ s = 1 }: { s?: number }) {
  const shape = useMemo(() => {
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.12 : 0.3; const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    return sh;
  }, []);
  return (
    <mesh scale={s}>
      <extrudeGeometry args={[shape, { depth: 0.08, bevelEnabled: false }]} />
      <meshStandardMaterial color="#FDE68A" emissive="#FBBF24" emissiveIntensity={0.8} />
    </mesh>
  );
}

function Rig({ onReady }: { onReady: () => void }) {
  const root = useRef<THREE.Group>(null!);
  const ready = useRef(false);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-4 * dt);
    const tx = state.pointer.y * 0.2 + scroll.p * 0.35;
    const ty = state.pointer.x * 0.35 - scroll.p * 0.3;
    root.current.rotation.x += (tx - root.current.rotation.x) * k;
    root.current.rotation.y += (ty - root.current.rotation.y) * k;
    if (!ready.current) { ready.current = true; onReady(); }
  });
  return (
    <group ref={root}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}><Book /></Float>
      {/* Slot: swap these for Maggie / Artie .glb models later */}
      <Float speed={2} floatIntensity={1.2}><group position={[0, 1.7, 0.6]}><Cross /></group></Float>
      <Float speed={1.6} floatIntensity={1}><group position={[-1.5, 1.2, 0.8]} rotation={[0, 0.5, 0]}><Ark /></group></Float>
      <Float speed={1.8} floatIntensity={1}><group position={[1.5, 1.25, 0.8]} rotation={[0, -0.4, 0]}><Robot /></group></Float>
      <Float speed={2.4} floatIntensity={1.5}><group position={[-0.8, 2.3, 0.2]}><Star s={0.8} /></group></Float>
      <Float speed={2.2} floatIntensity={1.5}><group position={[0.9, 2.4, 0.3]}><Star s={0.6} /></group></Float>
      <Float speed={2.6} floatIntensity={1.5}><group position={[2.2, 0.3, 0.4]}><Star s={0.5} /></group></Float>
      <Sparkles count={40} scale={[5, 4, 2]} position={[0, 1, 0.5]} size={3} color="#FBBF24" speed={0.4} />
    </group>
  );
}

export default function StorybookScene() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => { scroll.p = Math.min(1, window.scrollY / Math.max(1, window.innerHeight)); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div ref={wrap} className="w-full h-full" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.8, 6.2], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Environment resolution={64}>
          <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} />
          <Lightformer intensity={1} color="#bde" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        </Environment>
        <group position={[0, -0.5, 0]}>
          <Rig onReady={() => wrap.current?.setAttribute("data-scene-ready", "true")} />
        </group>
      </Canvas>
    </div>
  );
}
