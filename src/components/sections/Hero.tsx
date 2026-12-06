import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Heart, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import music from '@/assets/storybook_fantasy_music.mp3.asset.json';
import { Button } from '@/components/ui/button';
import meadow from '@/assets/storybook-meadow.webp.asset.json';
import { assetUrl } from '@/lib/assetUrl';
import { gameLinks, characters } from '@/components/storybook/content';
import { booksData } from '@/data/bookReviews';
import { OPENING_SECONDS } from '@/components/storybook/opening';
const Scene = lazy(()=>import('@/components/storybook/StorybookScene'));
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}> {
 state={failed:false}; static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?this.props.fallback:this.props.children;}
}
function IllustratedBook() {
 return <div className="storybook-fallback" aria-label="Maggie with her books"><div className="fallback-covers">{['creation','gnlh','gllh'].map(id=>{const b=booksData.find(b=>b.id===id);return b?<img key={id} src={b.coverImage} alt={b.title} />:null;})}</div><img className="fallback-maggie" src={characters[0].image} alt="Maggie" /></div>;
}
export default function Hero() {
 const [reduced,setReduced]=useState(true);
 const [supported,setSupported]=useState(false);
 const [finished,setFinished]=useState(false);
 const [ready,setReady]=useState(false);
 const [replay,setReplay]=useState(0);
 useEffect(()=>{
   const media=window.matchMedia('(prefers-reduced-motion: reduce)');
   const update=()=>setReduced(media.matches); update(); media.addEventListener('change',update);
   try { const canvas=document.createElement('canvas'); const gl=canvas.getContext('webgl2')||canvas.getContext('webgl'); setSupported(Boolean(gl)); gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch {setSupported(false);}
   return ()=>media.removeEventListener('change',update);
 },[]);
 const audio=useRef<HTMLAudioElement|null>(null);
 const [musicOn,setMusicOn]=useState(()=>localStorage.getItem('storybook-music')!=='off');
 useEffect(()=>{
   const el=new Audio(assetUrl(music.url)); el.loop=true; el.volume=0.35; audio.current=el;
   return ()=>{el.pause();audio.current=null;};
 },[]);
 useEffect(()=>{
   const el=audio.current; if(!el) return;
   if(!musicOn){el.pause();return;}
   // Browsers block sound until the visitor interacts, so retry on the first tap, click or key.
   const tryPlay=()=>{el.play().then(()=>remove()).catch(()=>{});};
   const remove=()=>{['pointerdown','keydown','touchstart'].forEach(e=>window.removeEventListener(e,tryPlay));};
   ['pointerdown','keydown','touchstart'].forEach(e=>window.addEventListener(e,tryPlay));
   tryPlay(); return remove;
 },[musicOn]);
 const toggleMusic=()=>{setMusicOn(v=>{localStorage.setItem('storybook-music',v?'off':'on');return !v;});};
 const complete=useCallback(()=>setFinished(true),[]);
 const onReady=useCallback(()=>setReady(true),[]);
 useEffect(()=>{if(!ready||finished||reduced)return;const timer=setTimeout(complete,OPENING_SECONDS*1000);return ()=>clearTimeout(timer);},[ready,finished,reduced,replay,complete]);
 useEffect(()=>{
   let hidden=false;
   const restart=()=>{setFinished(false);setReady(false);setReplay(v=>v+1);};
   const onVis=()=>{if(document.hidden){hidden=true;}else if(hidden){hidden=false;restart();}};
   const onShow=(e:PageTransitionEvent)=>{if(e.persisted)restart();};
   document.addEventListener('visibilitychange',onVis);window.addEventListener('pageshow',onShow);
   return ()=>{document.removeEventListener('visibilitychange',onVis);window.removeEventListener('pageshow',onShow);};
 },[]);
 return <section id="home" className="storybook-hero relative overflow-hidden">
   <img src={assetUrl(meadow.url)} className="absolute inset-0 h-full w-full object-cover" alt="" loading="eager" />
   <div className="relative z-10 container px-5 pt-28 md:pt-32 text-center">
    <p className="storybook-eyebrow flex items-center justify-center gap-2"><Heart className="h-4 w-4" /> Little stories. Lifelong wonder.</p>
    <h1 className="text-4xl md:text-6xl font-display mt-3 md:mt-4">Books by <span className="italic text-secondary">Maggie</span></h1>
    <p className="text-lg md:text-2xl font-display mt-3 md:mt-4">Big Bible adventures, through little puppy eyes.</p>
    <p className="max-w-xl mx-auto text-muted-foreground text-base md:text-lg mt-3">Open a book. Meet a friend. Discover God's love.<br className="hidden sm:block" /> Faith-filled stories to share with the little hearts you love.</p>
    <div className="flex flex-wrap justify-center gap-3 mt-4 md:mt-6"><Button variant="storybook" size="lg" asChild><Link to="/books"><BookOpen />Explore the Books<ArrowRight /></Link></Button><Button variant="paper" size="lg" asChild><Link to="/online-library">Read Free Stories<ArrowRight /></Link></Button></div>
   </div>
   <div className="storybook-scene relative" data-scene-ready={ready || reduced || !supported ? 'true':undefined}>
    <div className="absolute bottom-1 right-5 md:top-2 md:bottom-auto md:right-12 z-20 flex gap-2">
      <Button variant="paper" size="sm" onClick={toggleMusic} aria-label={musicOn?'Turn music off':'Turn music on'}>{musicOn?<Volume2 />:<VolumeX />}{musicOn?'Music on':'Music off'}</Button>
      {!reduced&&supported&&<Button variant="paper" size="sm" onClick={()=>{if(finished){setFinished(false);setReady(false);setReplay(v=>v+1);}else complete();}} aria-label={finished?'Replay opening':'Skip opening'}>{finished?<RotateCcw />:<SkipForward />}{finished?'Replay the magic':'Skip opening'}</Button>}
    </div>
    {!reduced&&supported?<SceneBoundary fallback={<IllustratedBook />}><Suspense fallback={<IllustratedBook />}><Scene key={replay} skip={finished} onReady={onReady}/></Suspense></SceneBoundary>:<IllustratedBook/>}
   </div>
   <div className="relative z-10 bg-background/90 border-y border-border/70">
    <div className="container px-5 py-3 flex flex-wrap justify-center items-center gap-x-5 gap-y-2"><Link to="/games" className="storybook-eyebrow">A little adventure?</Link>{gameLinks.map(g=><Button asChild variant="link" size="sm" className="h-auto p-0 text-secondary text-xs md:text-sm" key={g.name}><a href={g.href} target="_blank" rel="noopener noreferrer"><g.Icon className="h-3.5 w-3.5" />{g.name}</a></Button>)}</div>
   </div>
 </section>;
}
