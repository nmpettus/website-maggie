import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { booksData } from '@/data/bookReviews';
import { characters } from './content';
import { openingProgress, revealProgress } from './opening';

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
  const pops = useRef<Array<THREE.Group | null>>([]);
  const start = useRef<number | null>(null);
  const ready = useRef(false);
  const covers = ['creation','gnlh','gllh'].map(id => booksData.find(b=>b.id===id)?.coverImage ?? '/images/gllh-cover.jpg');
  const textures = useTexture([...covers, ...characters.map(c=>c.image)]);
  const paper = useMemo(paperTexture, []);
  const colors = useMemo(palette, []);
  useFrame((state, dt) => {
    if (start.current === null) start.current = performance.now();
    const elapsed = (performance.now()-start.current)/1000;
    const progress = openingProgress(elapsed,skip);
    if (lid.current) lid.current.rotation.z = -(1-revealProgress(progress,0))*Math.PI*0.93;
    if (turning.current) { turning.current.rotation.z = -Math.PI*revealProgress(progress,0.12); turning.current.visible = progress < 0.8; }
    pops.current.forEach((pop,i) => { if (!pop) return; const t=revealProgress(progress,0.2+i*0.055); pop.scale.y=Math.max(0.001,t); });
    if (root.current) {
      const target = skip ? 0 : state.pointer.x*0.045;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y,target,3,Math.min(dt,0.05));
    }
    if (!ready.current) { ready.current=true; requestAnimationFrame(onReady); }
  });
  return <group ref={root} position={[0,-0.65,0]}>
    <mesh position={[0,-0.16,0]} receiveShadow><boxGeometry args={[7.8,0.24,4.0]} /><meshStandardMaterial color={colors.cover} roughness={0.75} /></mesh>
    <mesh position={[0,0,0]} receiveShadow><boxGeometry args={[7.6,0.18,3.8]} /><meshStandardMaterial map={paper} roughness={0.95} /></mesh>
    {[-1,1].map(side=><mesh key={side} rotation={[-Math.PI/2,0,side*0.015]} position={[side*1.93,0.105,0]} receiveShadow><planeGeometry args={[3.72,3.65]} /><meshStandardMaterial map={paper} side={THREE.DoubleSide} /></mesh>)}
    <mesh position={[0,0.15,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[0.065,3.8]} /><meshStandardMaterial color={colors.gold} /></mesh>
    <group ref={lid} position={[0,0.15,0]}><mesh position={[-1.9,0,0]}><boxGeometry args={[3.8,0.08,3.9]} /><meshStandardMaterial map={paper} /></mesh></group>
    <group ref={turning} position={[0,0.18,0]}><mesh position={[1.86,0,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[3.7,3.6]} /><meshStandardMaterial map={paper} side={THREE.DoubleSide} /></mesh></group>
    {textures.slice(0,3).map((texture,i)=><group key={covers[i]} ref={el=>{pops.current[i]=el;}} position={[(i-1)*2.3,0.16,0.1]} rotation={[0,(i-1)*-0.12,0]}>
      <mesh position={[0,1.4,-0.08]} castShadow><boxGeometry args={[2.05,2.8,0.16]} /><meshStandardMaterial color={colors.cover} /></mesh>
      <mesh position={[0,1.4,0.015]}><planeGeometry args={[2.02,2.77]} /><meshStandardMaterial map={texture} roughness={0.75} /></mesh>
    </group>)}
    {textures.slice(3).map((texture,i)=><group key={characters[i].name} ref={el=>{pops.current[i+3]=el;}} position={[[-3.0,-1.05,1.05,3.0][i],0.17,1.15]}>
      <mesh position={[0,0.62,0]} castShadow><planeGeometry args={[1.22,1.24]} /><meshStandardMaterial map={texture} transparent alphaTest={0.1} side={THREE.DoubleSide} roughness={0.85} /></mesh>
    </group>)}
  </group>;
}
export default function StorybookScene({ skip, onReady }: { skip: boolean; onReady: () => void }) {
  return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,5.2,10.8],fov:28}} gl={{alpha:true,antialias:true}} aria-label="An opening storybook with Maggie, her friends and real book covers">
    <ambientLight intensity={1.4} />
    <directionalLight position={[3,8,6]} intensity={2.5} castShadow shadow-mapSize={[512,512]} />
    <Environment resolution={64}><Lightformer intensity={1.5} position={[0,5,0]} scale={[10,10,1]} /><Lightformer intensity={0.7} position={[-5,2,2]} rotation-y={Math.PI/2} scale={[8,4,1]} /></Environment>
    <Suspense fallback={null}><Popups skip={skip} onReady={onReady} /></Suspense>
  </Canvas>;
}
