import { Component, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Gift, Heart, RotateCcw, SkipForward, Volume2, VolumeX, Sparkles } from 'lucide-react';
import music from '@/assets/storybook_overture.mp3.asset.json';
import { Button } from '@/components/ui/button';
import meadow from '@/assets/storybook-meadow.webp.asset.json';
import { assetUrl } from '@/lib/assetUrl';
import { gameLinks, characters } from '@/components/storybook/content';
import { booksData } from '@/data/bookReviews';
import { StorybookScene as Scene, preloadScene } from '@/components/storybook/loadScene';
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode;onError:()=>void},{failed:boolean}> {
 state={failed:false}; static getDerivedStateFromError(){return {failed:true};}
 componentDidCatch(){this.props.onError();}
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
 const started=true;
 const [replay,setReplay]=useState(0);
 const [phase,setPhase]=useState('A whole world inside a book');
 const [musicOn,setMusicOn]=useState(false);
 const [soundError,setSoundError]=useState(false);
 const audio=useRef<HTMLAudioElement|null>(null);
 const soundWanted=useRef(false);
 const musicAttempted=useRef(false);
 useEffect(()=>{
   const media=window.matchMedia('(prefers-reduced-motion: reduce)');
   const update=()=>setReduced(media.matches); update(); media.addEventListener('change',update);
   if(!media.matches)void preloadScene().catch(()=>setFinished(true));
   try { const canvas=document.createElement('canvas'); const gl=canvas.getContext('webgl2')||canvas.getContext('webgl'); setSupported(Boolean(gl)); gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch {setSupported(false);}
   return ()=>media.removeEventListener('change',update);
 },[]);
 const playMusic=useCallback(()=>{
   const el=audio.current; if(!el)return;
   soundWanted.current=true; el.volume=.65; setSoundError(false);
   void el.play().then(()=>{if(soundWanted.current)setMusicOn(true);else el.pause();}).catch(()=>{setMusicOn(false);setSoundError(true);});
 },[]);
 useEffect(()=>{
   if(!ready||reduced||!supported||musicAttempted.current)return;
   musicAttempted.current=true;playMusic();
 },[ready,reduced,supported,playMusic]);
 const toggleMusic=()=>{
   if(musicOn){soundWanted.current=false;audio.current?.pause();setMusicOn(false);}else playMusic();
 };
 const complete=useCallback(()=>setFinished(true),[]);
 const onReady=useCallback(()=>setReady(true),[]);
 const restart=useCallback(()=>{
   setFinished(false);setReady(false);setPhase('A whole world inside a book');setReplay(v=>v+1);
 },[]);
 const onPhase=useCallback((label:string)=>{
   setPhase(label);
 },[]);
 useEffect(()=>{
   let hidden=false;
   const onVis=()=>{if(document.hidden){hidden=true;audio.current?.pause();setMusicOn(false);}else if(hidden){hidden=false;restart();}};
   const onShow=(e:PageTransitionEvent)=>{if(e.persisted)restart();};
   document.addEventListener('visibilitychange',onVis);window.addEventListener('pageshow',onShow);
   return ()=>{document.removeEventListener('visibilitychange',onVis);window.removeEventListener('pageshow',onShow);};
 },[restart]);
 useEffect(()=>()=>{soundWanted.current=false;audio.current?.pause();},[]);
 const cinematic=!reduced&&supported&&!finished;
 return <section id="home" className="storybook-hero relative overflow-hidden">
   <audio ref={audio} src={assetUrl(music.url)} preload="auto" data-testid="storybook-audio" onEnded={()=>{soundWanted.current=false;setMusicOn(false);}} onError={()=>{setMusicOn(false);setSoundError(true);}} />
   <img src={assetUrl(meadow.url)} className="absolute inset-0 h-full w-full object-cover" alt="" loading="eager" />
   <div className="relative z-30 container px-5 pt-28 md:pt-32 text-center">
    <p className="storybook-eyebrow flex items-center justify-center gap-2"><Heart className="h-4 w-4" /> Little stories. Lifelong wonder.</p>
    <div className="hero-title-giveaway mt-3 md:mt-4">
     <h1 className="text-[clamp(3.5rem,8vw,6.5rem)] leading-[1.05] font-display">Books by <span className="italic text-secondary">Maggie</span></h1>
     <Link to="/giveaway" className="hero-giveaway-cloud">
      <svg viewBox="0 0 240 140" aria-hidden="true" focusable="false" className="hero-giveaway-cloud-shape"><path d="M45 126C23 126 8 110 8 90C8 72 21 58 38 55C37 33 54 17 75 17C88 17 99 22 106 32C115 13 134 5 153 10C172 14 184 29 185 47C209 44 232 62 232 86C232 110 215 126 191 126Z" /></svg>
      <span className="hero-giveaway-cloud-label"><Gift className="h-6 w-6" aria-hidden="true" /><span>Win a Maggie<br />Book!</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
     </Link>
    </div>
    <p className="text-lg md:text-2xl font-display mt-3 md:mt-4">Big Bible adventures, through little puppy eyes.</p>
    <p className="max-w-xl mx-auto text-muted-foreground text-base md:text-lg mt-3">Open a book. Meet a friend. Discover God's love.<br className="hidden sm:block" /> Faith-filled stories to share with the little hearts you love.</p>
    <div className="flex flex-wrap justify-center gap-3 mt-4 md:mt-6"><Button variant="storybook" size="lg" asChild><Link to="/books"><BookOpen />Explore the Books<ArrowRight /></Link></Button><Button variant="paper" size="lg" asChild><Link to="/online-library">Read Free Stories<ArrowRight /></Link></Button></div>
   </div>
   <div className={`storybook-scene relative ${cinematic?'storybook-cinema':''}`} data-testid="storybook-stage" data-scene-ready={ready || reduced || !supported ? 'true':undefined} data-opening={cinematic?(started?'playing':'waiting'):'finished'} aria-label={cinematic?'Storybook opening':'Maggie’s enchanted storybook'}>
    {cinematic&&<><div className="cinema-halo" /><div className="cinema-heading"><h2 className="font-display">{started?phase:'Let a little wonder in.'}</h2><p>{started?'Real stories. Little heroes. Big adventures.':'An enchanted storybook is waiting to open.'}</p></div></>}
    <div className={`opening-controls ${cinematic?'opening-controls-cinema':''}`}>
      {(started||!cinematic)&&<Button variant="paper" size="sm" onClick={toggleMusic} aria-label={musicOn?'Turn music off':'Turn music on'}>{musicOn?<Volume2 />:<VolumeX />}{musicOn?'Music playing':'Play music'}</Button>}
      {!reduced&&supported&&<Button variant="paper" size="sm" onClick={()=>{if(finished){restart();}else complete();}} aria-label={finished?'Replay opening':'Skip opening'}>{finished?<RotateCcw />:<SkipForward />}{finished?'Replay the magic':'Skip opening'}</Button>}
    </div>
    {!reduced&&supported?<SceneBoundary fallback={<IllustratedBook />} onError={complete}><Suspense fallback={<IllustratedBook />}><Scene key={replay} skip={finished} playing={started} onReady={onReady} onComplete={complete} onPhase={onPhase}/></Suspense></SceneBoundary>:<IllustratedBook/>}
    {cinematic&&started&&<div className="cinema-footer"><Sparkles className="h-4 w-4" /><span>Every page opens a new adventure</span></div>}
    {soundError&&<p role="status" className="opening-sound-error">The storybook plays automatically. Tap Play music to enable sound.</p>}
   </div>
   <div className="relative z-10 bg-background/90 border-y border-border/70">
    <div className="container px-5 py-3 flex flex-wrap justify-center items-center gap-x-5 gap-y-2"><Link to="/games" className="storybook-eyebrow">A little adventure?</Link>{gameLinks.map(g=><Button asChild variant="link" size="sm" className="h-auto p-0 text-secondary text-xs md:text-sm" key={g.name}><a href={g.href} target="_blank" rel="noopener noreferrer"><g.Icon className="h-3.5 w-3.5" />{g.name}</a></Button>)}</div>
   </div>
 </section>;
}
