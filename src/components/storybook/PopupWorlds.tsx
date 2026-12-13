/** @jsxRuntime classic */
/** @jsx sceneElement */
/** @jsxFrag Fragment */
import { sceneElement } from './sceneElement';
import { Fragment, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type Colors = {paper:THREE.Color;gold:THREE.Color;sky:THREE.Color;cover:THREE.Color;ink:THREE.Color};
// Intentionally folded-paper stage sculptures, not substitute character models.
function silhouette(kind:'ark'|'whale'|'wave'|'hill') {
 const s=new THREE.Shape();
 if(kind==='ark') {s.moveTo(-1.55,0);s.quadraticCurveTo(-1.3,-.85,0,-.85);s.quadraticCurveTo(1.3,-.85,1.55,0);s.lineTo(.8,0);s.lineTo(.8,.65);s.lineTo(.3,1);s.lineTo(-.8,.65);s.lineTo(-.8,0);s.closePath();}
 if(kind==='whale') {s.moveTo(-1.65,0);s.bezierCurveTo(-1.8,1.4,.6,1.6,1.3,.35);s.lineTo(2,.8);s.lineTo(1.85,.15);s.lineTo(2,-.4);s.lineTo(1.25,-.15);s.bezierCurveTo(.5,-1.1,-1.5,-.9,-1.65,0);s.closePath();}
 if(kind==='wave') {s.moveTo(-3,-.35);s.lineTo(-3,0);for(let i=0;i<6;i++){const x=-3+i;s.quadraticCurveTo(x+.3,.5,x+.6,.06);s.quadraticCurveTo(x+.8,-.12,x+1,0);}s.lineTo(3,-.35);s.closePath();}
 if(kind==='hill') {s.moveTo(-3,0);s.quadraticCurveTo(-1.5,2.1,0,0);s.quadraticCurveTo(1.7,1.5,3,0);s.closePath();}
 return new THREE.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.02,bevelThickness:.015});
}
function PaperShape({kind,color,position=[0,0,0]}:{kind:'ark'|'whale'|'wave'|'hill';color:THREE.Color;position?:[number,number,number]}) {
 const geometry=useMemo(()=>silhouette(kind),[kind]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} position={position} castShadow><meshStandardMaterial color={color} roughness={.85} /></mesh>;
}
export function PopupWorlds({ index, rise, colors, artie }: {index:number;rise:React.MutableRefObject<number>;colors:Colors;artie:THREE.Texture}) {
 const group=useRef<THREE.Group>(null),sun=useRef<THREE.Group>(null),actor=useRef<THREE.Group>(null);
 useFrame(({clock})=>{
  const t=clock.elapsedTime;if(group.current){group.current.visible=rise.current>.01;group.current.scale.set(1,Math.max(.001,rise.current),1);}
  if(sun.current)sun.current.rotation.z=t*.17;
  if(actor.current){actor.current.position.y=1.2+Math.sin(t*2.5)*.17;actor.current.rotation.z=Math.sin(t*2)*.07;}
 });
 return <group ref={group} position={[0,.16,-.6]}>
  {index===0&&<>
   <PaperShape kind="hill" color={colors.cover} position={[0,0,-.6]} />
   <group ref={sun} position={[0,2.1,-.4]}>
    <mesh><circleGeometry args={[.65,32]} /><meshStandardMaterial color={colors.gold} emissive={colors.gold} emissiveIntensity={.4} side={THREE.DoubleSide} /></mesh>
    {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <mesh key={i} position={[Math.sin(a)*1.03,Math.cos(a)*1.03,0]} rotation={[0,0,-a]}><coneGeometry args={[.1,.38,3]} /><meshStandardMaterial color={colors.gold} /></mesh>;})}
   </group>
   {[-2,2].map(x=><group key={x} position={[x,1.2,0]}>{[-.3,0,.3].map((d,i)=><mesh key={i} position={[d,i===1?.1:0,0]}><sphereGeometry args={[.34,12,8]} /><meshStandardMaterial color={colors.paper} /></mesh>)}</group>)}
  </>}
  {(index===1||index===2)&&<>
   <PaperShape kind="wave" color={colors.sky} position={[0,.25,-.25]} />
   <group ref={actor} position={[0,1.2,0]}>
    <PaperShape kind={index===1?'ark':'whale'} color={index===1?colors.gold:colors.cover} />
    {index===1?[-.55,0,.55].map(x=><mesh key={x} position={[x,.35,.115]}><circleGeometry args={[.1,12]} /><meshBasicMaterial color={colors.ink} /></mesh>):<>
     <mesh position={[-1.08,.4,.13]}><circleGeometry args={[.095,16]} /><meshBasicMaterial color={colors.paper} /></mesh><mesh position={[-1.1,.4,.14]}><circleGeometry args={[.05,12]} /><meshBasicMaterial color={colors.ink} /></mesh>
     {[-1,0,1].map((d,i)=><mesh key={i} position={[-.45+d*.25,1.45+Math.abs(d)*.15,0]} rotation={[0,0,d*-.35]}><capsuleGeometry args={[.045,.55,3,6]} /><meshStandardMaterial color={colors.sky} /></mesh>)}
    </>}
   </group>
   <PaperShape kind="wave" color={colors.cover} position={[0,.15,.65]} />
   <PaperShape kind="wave" color={colors.sky} position={[0,.04,1]} />
  </>}
  {index===3&&<>
   <group ref={actor}>
    <mesh position={[0,.65,.1]}><planeGeometry args={[2.1,2.6]} /><meshStandardMaterial map={artie} transparent alphaTest={.08} side={THREE.DoubleSide} /></mesh>
    {[-2,2].map(x=><group key={x} position={[x,.7,0]} rotation={[0,0,x*.2]}><mesh><torusGeometry args={[.48,.09,6,16]} /><meshStandardMaterial color={colors.gold} metalness={.3} /></mesh>{Array.from({length:6},(_,i)=><mesh key={i} position={[Math.sin(i*Math.PI/3)*.65,Math.cos(i*Math.PI/3)*.65,0]}><octahedronGeometry args={[.14]} /><meshStandardMaterial color={colors.sky} /></mesh>)}</group>)}
   </group>
  </>}
 </group>;
}
