import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { booksData } from '@/data/bookReviews';
import { characters } from './content';
import { pagePreview, PREVIEW_END_SECONDS, PREVIEW_START_SECONDS, revealProgress } from './opening';
import { previewSpreads } from './previewPages';

function palette() {
  const css = getComputedStyle(document.documentElement);
  const color = (token: string) => new THREE.Color(`hsl(${css.getPropertyValue(token).trim().split(/\s+/).join(', ')})`);
  return { paper: color('--background'), cover: color('--secondary'), gold: color('--gold'), sky: color('--sky'), ink: color('--foreground') };
}
function paperTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const colors = palette(); ctx.fillStyle = colors.paper.getStyle(); ctx.fillRect(0, 0, 256, 256);
    for (let i=0;i<3000;i++) { ctx.globalAlpha = 0.035; ctx.fillStyle = colors.ink.getStyle(); ctx.fillRect((i*73)%256,(i*131)%256,1,1); }
    ctx.globalAlpha=0.12; ctx.strokeStyle=colors.gold.getStyle(); ctx.strokeRect(12,12,232,232);
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace; return texture;
}
function Popups({ skip, onReady }: { skip: boolean; onReady: () => void }) {
  const root = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const turning = useRef<THREE.Group>(null);
  const pages = useRef<THREE.Group>(null);
  const pageMeshes = useRef<Array<THREE.Mesh | null>>([]);
  const pops = useRef<Array<THREE.Group | null>>([]);
  const orbit = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const ready = useRef(false);
  const covers = ['creation','gnlh','gllh'].map(id => booksData.find(b=>b.id===id)?.coverImage ?? '/images/gllh-cover.jpg');
  const textures = useTexture([...covers, ...characters.map(c=>c.image)]);
  const samples = useTexture(previewSpreads.flatMap(spread => [spread.left.src, spread.right.src]));
  const paper = useMemo(paperTexture, []);
  const colors = useMemo(palette, []);
  useFrame((state, dt) => {
    start.current = (start.current ?? 0) + Math.min(dt, 0.05);
    const elapsed = start.current;
    const preview = pagePreview(elapsed, skip, previewSpreads.length);
    const finale = skip ? 1 : Math.max(0, (elapsed - PREVIEW_END_SECONDS) / 3);
    if (lid.current) lid.current.rotation.z = -(1 - Math.min(1, elapsed / PREVIEW_START_SECONDS)) * Math.PI * 0.93;
    if (skip && lid.current) lid.current.rotation.z = 0;
    if (lid.current) lid.current.visible = !skip && elapsed < PREVIEW_START_SECONDS;
    if (pages.current) pages.current.visible = preview.visible;
    if (turning.current) { turning.current.rotation.z = Math.PI * preview.turn; turning.current.visible = preview.visible && preview.turn > 0; }
    // The right page lifts over the spine, revealing the next book underneath.
    const indices = [preview.index * 2, (preview.turn > 0 ? preview.next : preview.index) * 2 + 1, preview.index * 2 + 1, preview.next * 2];
    pageMeshes.current.forEach((mesh, i) => {
      const texture = samples[indices[i]];
      if (!mesh || !texture || !(mesh.material instanceof THREE.MeshBasicMaterial)) return;
      mesh.material.map = texture;
      const image = texture.image as { width?: number; height?: number } | undefined;
      const aspect = (image?.width || 1) / (image?.height || 1);
      mesh.scale.set(Math.min(3.52, 3.52 * aspect), Math.min(3.52, 3.52 / aspect), 1);
    });
    const clock = state.clock.elapsedTime;
    // Pages bow upward mid-turn so the flip reads as paper, not a rigid board.
    if (turning.current) turning.current.position.y = 0.15 + Math.sin(Math.PI * preview.turn) * 0.35;
    pops.current.forEach((pop,i) => {
      if (!pop) return; const t=revealProgress(finale,i*0.045); pop.visible=t>0;
      const overshoot = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.25 : 1;
      pop.scale.set(1, Math.max(0.001,t*overshoot), 1);
      // Characters hop happily once revealed; covers sway.
      pop.position.y = 0.16 + (t >= 1 ? (i >= 3 ? Math.abs(Math.sin(clock * 2.6 + i)) * 0.28 : Math.sin(clock * 1.4 + i) * 0.06) : 0);
      pop.rotation.y = (i < 3 ? (i-1)*-0.12 : 0) + (t >= 1 ? Math.sin(clock * 1.1 + i) * 0.08 : (1 - t) * Math.PI);
    });
    if (orbit.current) { orbit.current.rotation.y = clock * 0.35; }
    if (root.current) {
      const intro = skip ? 1 : Math.min(1, elapsed / 1.4);
      root.current.scale.setScalar((1.3 - 0.3 * Math.min(1, finale)) * (0.6 + 0.4 * (1 - Math.pow(1 - intro, 3))));
      root.current.position.y = -0.65 + Math.sin(clock * 1.2) * 0.08;
      const target = skip ? 0 : state.pointer.x*0.045;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y,target,3,Math.min(dt,0.05));
    }
    if (!ready.current) { ready.current=true; requestAnimationFrame(onReady); }
  });
  return <group ref={root} position={[0,-0.65,0]}>
    <group ref={orbit}>
      {Array.from({length:10},(_,i)=>{const a=(i/10)*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*5.2,1.2+Math.sin(i*1.7)*0.8,Math.sin(a)*3.2]} rotation={[0,0,a]}><octahedronGeometry args={[0.16,0]} /><meshStandardMaterial color={i%2?colors.gold:colors.sky} emissive={i%2?colors.gold:colors.sky} emissiveIntensity={0.8} /></mesh>;})}
    </group>
    <Sparkles count={90} scale={[10,4,6]} position={[0,1.6,0]} size={5} speed={0.6} color={colors.gold} />
    <Sparkles count={40} scale={[8,3,5]} position={[0,1.2,0.5]} size={3} speed={0.9} color={colors.sky} />
    <mesh position={[0,-0.16,0]} receiveShadow><boxGeometry args={[7.8,0.24,4.0]} /><meshStandardMaterial color={colors.cover} roughness={0.75} /></mesh>
    <mesh position={[0,0,0]} receiveShadow><boxGeometry args={[7.6,0.18,3.8]} /><meshStandardMaterial map={paper} roughness={0.95} /></mesh>
    {[-1,1].map(side=><mesh key={side} rotation={[-Math.PI/2,0,side*0.015]} position={[side*1.93,0.105,0]} receiveShadow><planeGeometry args={[3.72,3.65]} /><meshStandardMaterial map={paper} side={THREE.DoubleSide} /></mesh>)}
    <mesh position={[0,0.15,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[0.065,3.8]} /><meshStandardMaterial color={colors.gold} /></mesh>
    <group ref={lid} position={[0,0.15,0]}><mesh position={[-1.9,0,0]}><boxGeometry args={[3.8,0.08,3.9]} /><meshStandardMaterial map={paper} /></mesh></group>
    <group ref={pages}>
      {[-1,1].map((side,i)=><mesh key={side} ref={el=>{pageMeshes.current[i]=el;}} position={[side*1.91,0.125,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[1,1]} /><meshBasicMaterial map={samples[i]} toneMapped={false} /></mesh>)}
      <group ref={turning} position={[0,0.15,0]}>
        <mesh position={[1.91,0,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[3.72,3.65]} /><meshStandardMaterial map={paper} side={THREE.DoubleSide} /></mesh>
        <mesh ref={el=>{pageMeshes.current[2]=el;}} position={[1.91,0.004,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[1,1]} /><meshBasicMaterial map={samples[1]} toneMapped={false} /></mesh>
        <mesh ref={el=>{pageMeshes.current[3]=el;}} position={[1.91,-0.004,0]} rotation={[Math.PI/2,0,Math.PI]}><planeGeometry args={[1,1]} /><meshBasicMaterial map={samples[2]} toneMapped={false} /></mesh>
      </group>
    </group>
    {textures.slice(0,3).map((texture,i)=><group key={covers[i]} ref={el=>{pops.current[i]=el;}} position={[(i-1)*2.3,0.16,0.1]} rotation={[0,(i-1)*-0.12,0]}>
      <mesh position={[0,1.4,-0.08]} castShadow><boxGeometry args={[2.05,2.8,0.16]} /><meshStandardMaterial color={colors.cover} /></mesh>
      <mesh position={[0,1.4,0.015]}><planeGeometry args={[2.02,2.77]} /><meshStandardMaterial map={texture} roughness={0.75} /></mesh>
    </group>)}
    {textures.slice(3).map((texture,i)=><group key={characters[i].name} ref={el=>{pops.current[i+3]=el;}} position={[[-3.0,-1.05,1.05,3.0][i],0.17,1.15]}>
      <mesh position={[0,0.62,0]} castShadow><planeGeometry args={[1.5,1.52]} /><meshStandardMaterial map={texture} transparent alphaTest={0.1} side={THREE.DoubleSide} roughness={0.85} /></mesh>
    </group>)}
  </group>;
}
export default function StorybookScene({ skip, onReady }: { skip: boolean; onReady: () => void }) {
  return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,6.8,9.6],fov:30}} gl={{alpha:true,antialias:true}} aria-label="A storybook flipping through real pages of Creation, Noah's Ark, Jonah and Maggie's AI Adventure before revealing Maggie and her friends">
    <ambientLight intensity={1.4} />
    <directionalLight position={[3,8,6]} intensity={2.5} castShadow shadow-mapSize={[512,512]} />
    <Environment resolution={64}><Lightformer intensity={1.5} position={[0,5,0]} scale={[10,10,1]} /><Lightformer intensity={0.7} position={[-5,2,2]} rotation-y={Math.PI/2} scale={[8,4,1]} /></Environment>
    <Stars radius={30} depth={20} count={400} factor={2.5} saturation={0} fade speed={1.2} />
    <Suspense fallback={null}><Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}><Popups skip={skip} onReady={onReady} /></Float></Suspense>
  </Canvas>;
}
