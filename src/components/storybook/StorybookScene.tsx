/** @jsxRuntime classic */
/** @jsx sceneElement */
import { sceneElement } from './sceneElement';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { booksData } from '@/data/bookReviews';
import { characters } from './content';
import { choreography, pagePreview, PREVIEW_END_SECONDS, PREVIEW_START_SECONDS, revealProgress } from './opening';
import { previewSpreads } from './previewPages';
import { PopupWorlds } from './PopupWorlds';
type SceneProps = {skip:boolean;playing:boolean;onReady:()=>void;onComplete:()=>void;onPhase:(label:string)=>void};
declare global { interface Window { __storybook?: {seek:(seconds:number)=>void;elapsed:number} } }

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
function Popups({ skip, playing, onReady, onComplete, onPhase }: SceneProps) {
  const root = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const turning = useRef<THREE.Group>(null);
  const pages = useRef<THREE.Group>(null);
  const pageMeshes = useRef<Array<THREE.Mesh | null>>([]);
  const pops = useRef<Array<THREE.Group | null>>([]);
  const orbit = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const ready = useRef(false);
  const completed = useRef(false);
  const phaseRef=useRef(-1);
  const [world,setWorld]=useState(0);
  const rise=useRef(0);
  const burst=useRef<THREE.Mesh>(null);
  const trail=useRef<THREE.Group>(null);
  const debugTime=useRef<number|null>(null);
  useEffect(()=>{
    if(!import.meta.env.DEV)return;
    const api={seek:(seconds:number)=>{debugTime.current=seconds;},elapsed:0};window.__storybook=api;
    return ()=>{if(window.__storybook===api)delete window.__storybook;};
  },[]);
  const covers = ['creation','noah','jonah','gnlh','gllh'].map(id => booksData.find(b=>b.id===id)?.coverImage ?? '/images/gllh-cover.jpg');
  // Start all artwork requests together instead of waiting for covers before samples.
  const artwork = useTexture([...covers, ...characters.map(c=>c.image), ...previewSpreads.flatMap(spread => [spread.left.src, spread.right.src])]);
  const textures = useMemo(()=>artwork.slice(0, covers.length+characters.length),[artwork]);
  const samples = artwork.slice(covers.length+characters.length);
  const puppets=useMemo(()=>textures.slice(5).map(texture=>{
    const source=texture.image as HTMLImageElement;
    const canvas=document.createElement('canvas');const ratio=Math.min(1,512/source.width);canvas.width=source.width*ratio;canvas.height=source.height*ratio;
    const ctx=canvas.getContext('2d');if(!ctx)return texture;
    ctx.drawImage(source,0,0,canvas.width,canvas.height);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);const w=canvas.width,h=canvas.height;const seen=new Uint8Array(w*h);const queue:number[]=[];
    const add=(i:number)=>{if(i<0||i>=w*h||seen[i])return;seen[i]=1;const p=i*4;if(Math.min(pixels.data[p],pixels.data[p+1],pixels.data[p+2])>210&&Math.max(pixels.data[p],pixels.data[p+1],pixels.data[p+2])-Math.min(pixels.data[p],pixels.data[p+1],pixels.data[p+2])<22)queue.push(i);};
    for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
    for(let n=0;n<queue.length;n++){const i=queue[n];pixels.data[i*4+3]=0;if(i%w>0)add(i-1);if(i%w<w-1)add(i+1);add(i-w);add(i+w);}
    ctx.putImageData(pixels,0,0);const cutout=new THREE.CanvasTexture(canvas);cutout.colorSpace=THREE.SRGBColorSpace;return cutout;
  }),[textures]);
  const paper = useMemo(paperTexture, []);
  const colors = useMemo(palette, []);
  useEffect(()=>()=>{paper.dispose();puppets.forEach(texture=>{if(!textures.includes(texture))texture.dispose();});},[paper,puppets,textures]);
  useFrame((state, dt) => {
    // Use active elapsed time, not capped physics time: software WebGL must not truncate the show.
    if(playing&&!document.hidden&&ready.current)start.current=(start.current??0)+dt;
    const elapsed = debugTime.current ?? start.current ?? 0;
    if(import.meta.env.DEV&&window.__storybook)window.__storybook.elapsed=elapsed;
    const motion=choreography(elapsed,skip);
    if(!playing&&!skip){motion.fly=1;motion.open=0;motion.burst=0;}
    const sceneIndex=motion.scene;
    rise.current=!skip&&elapsed>=3&&elapsed<19?motion.sceneRise:0;
    const phase=elapsed<3?0:elapsed<19?1+sceneIndex:elapsed<22?5:6;
    if(phaseRef.current!==phase){phaseRef.current=phase;setWorld(sceneIndex);if(playing)onPhase(['The book awakens…','Let there be wonder','All aboard Noah’s Ark','A whale of an adventure','Big ideas. Little friends.','Meet your storybook friends','The adventure is yours'][phase]);}
    if(motion.done&&playing&&!completed.current){completed.current=true;onComplete();}
    if(burst.current){burst.current.visible=motion.burst>0;burst.current.scale.setScalar(1+(1-motion.burst)*9);const material=burst.current.material as THREE.MeshBasicMaterial;material.opacity=motion.burst*.45;}
    if(trail.current){trail.current.visible=playing&&!skip&&elapsed<3;trail.current.rotation.z=elapsed;}
    const portrait=state.size.width/state.size.height<.8;
    const settle=skip?1:motion.settle;
    const cameraX=(portrait?.6:1.6)*Math.sin(elapsed*.45)*(1-settle)*motion.fly;
    const cameraY=8.5-2.1*motion.finale;
    const cameraZ=Math.max(12.5,16/(state.size.width/state.size.height));
    state.camera.position.set(cameraX,cameraY,cameraZ);state.camera.lookAt(0,.8,0);
    if(state.camera instanceof THREE.PerspectiveCamera){const fov=portrait?43:36; if(state.camera.fov!==fov){state.camera.fov=fov;state.camera.updateProjectionMatrix();}}

    const preview = pagePreview(elapsed, skip, previewSpreads.length);
    const finale = skip ? 1 : Math.max(0, (elapsed - PREVIEW_END_SECONDS) / 3);
    if (lid.current) lid.current.rotation.z = -(1 - motion.open) * Math.PI * 0.98;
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
      if (!pop) return; const t=revealProgress(finale,i*0.025); pop.visible=t>0;
      const overshoot = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.25 : 1;
      pop.scale.set(i<5?.82:1.15, Math.max(0.001,t*overshoot)*(i<5?.82:1.15), 1);
      // Real illustrated characters unfold as paper puppets, then hop toward the viewer.
      if(i>=5)pop.position.z=1.15+motion.finale*.55;
      if(i<5){pop.position.x=(i-2)*1.55;pop.position.y=.18+(1-Math.abs(i-2)/2)*.4;pop.rotation.z=(i-2)*-.08;}
      // Characters hop happily once revealed; covers sway.
      pop.position.y = (i<5?.18+(1-Math.abs(i-2)/2)*.4:.16) + (t >= 1 ? (i >= 5 ? Math.abs(Math.sin(clock * 2.6 + i)) * 0.28 : Math.sin(clock * 1.4 + i) * 0.06) : 0);
      pop.rotation.y = (i < 5 ? (i-2)*-0.16 : 0) + (t >= 1 ? Math.sin(clock * 1.1 + i) * 0.08 : (1 - t) * Math.PI);
    });
    if (orbit.current) { orbit.current.rotation.y = clock * 0.35; }
    if (root.current) {
      root.current.scale.setScalar((1.35-.35*settle)*(.15+.85*motion.fly));
      root.current.position.set((1-motion.fly)*-3, -.65+(1-motion.fly)*3+Math.sin(clock*1.2)*.06, -(1-motion.fly)*9);
      root.current.rotation.y=(1-motion.fly)*Math.PI*1.5+(skip?0:state.pointer.x*.04);
      root.current.rotation.z=(1-motion.fly)*-.4;

    }
    if (!ready.current) { ready.current=true; requestAnimationFrame(onReady); }
  });
  return <group ref={root} position={[0,-0.65,0]}>
    <PopupWorlds index={world} rise={rise} colors={colors} artie={puppets[3]} />
    <mesh ref={burst} position={[0,.5,-.5]}><sphereGeometry args={[1,16,12]} /><meshBasicMaterial color={colors.gold} transparent opacity={0} depthWrite={false} /></mesh>
    <group ref={trail}>{Array.from({length:18},(_,i)=><mesh key={i} position={[Math.sin(i*2.4)*(1+i*.15),Math.cos(i*2.4)*(1+i*.08),-i*.35]}><octahedronGeometry args={[.08+i*.004]} /><meshBasicMaterial color={colors.gold} /></mesh>)}</group>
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
    {textures.slice(0,5).map((texture,i)=><group key={covers[i]} ref={el=>{pops.current[i]=el;}} position={[(i-2)*1.55,0.16,-.7]} rotation={[0,(i-1)*-0.12,0]}>
      <mesh position={[0,1.4,-0.08]} castShadow><boxGeometry args={[2.05,2.8,0.16]} /><meshStandardMaterial color={colors.cover} /></mesh>
      <mesh position={[0,1.4,0.015]}><planeGeometry args={[2.02,2.77]} /><meshStandardMaterial map={texture} roughness={0.75} /></mesh>
    </group>)}
    {puppets.map((texture,i)=><group key={characters[i].name} ref={el=>{pops.current[i+5]=el;}} position={[[-3.0,-1.05,1.05,3.0][i],0.17,1.15]}>
      <mesh position={[0,0.62,0]} castShadow><planeGeometry args={[1.5,1.52]} /><meshStandardMaterial map={texture} transparent alphaTest={0.1} side={THREE.DoubleSide} roughness={0.85} /></mesh>
    </group>)}
  </group>;
}
export default function StorybookScene(props: SceneProps) {
  const mobile=window.innerWidth<640;
  return <Canvas resize={{scroll:false,debounce:0}} shadows={!mobile} dpr={[1,1.25]} camera={{position:[0,6.8,9.6],fov:30}} gl={{alpha:true,antialias:true}} aria-label="A storybook flipping through real pages of Creation, Noah's Ark, Jonah and Maggie's AI Adventure before revealing Maggie and her friends">
    <ambientLight intensity={1.4} />
    <directionalLight position={[3,8,6]} intensity={2.5} castShadow={!mobile} shadow-mapSize={[512,512]} />
    <Environment resolution={64}><Lightformer intensity={1.5} position={[0,5,0]} scale={[10,10,1]} /><Lightformer intensity={0.7} position={[-5,2,2]} rotation-y={Math.PI/2} scale={[8,4,1]} /></Environment>
    <Stars radius={30} depth={20} count={mobile?120:400} factor={2.5} saturation={0} fade speed={1.2} />
    <Suspense fallback={null}><Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}><Popups {...props} /></Float></Suspense>
  </Canvas>;
}
