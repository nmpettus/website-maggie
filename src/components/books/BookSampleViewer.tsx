import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { SamplePage } from '@/data/bookReviews';
interface Props {isOpen:boolean;onClose:()=>void;bookTitle:string;samplePages:SamplePage[]}
export default function BookSampleViewer({isOpen,onClose,bookTitle,samplePages}:Props){
 const [current,setCurrent]=useState(0);const [zoom,setZoom]=useState(false);const touch=useRef<number|null>(null);
 if(!samplePages.length)return null;
 const selected=samplePages[current]??samplePages[0];
 const move=(d:number)=>{setCurrent(v=>(v+d+samplePages.length)%samplePages.length);setZoom(false);};
 return <Dialog open={isOpen} onOpenChange={v=>{if(!v)onClose();}}><DialogContent className="max-w-4xl w-[95vw] max-h-[94dvh] p-4 flex flex-col gap-3" onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);}}>
  <DialogTitle className="pr-8 text-lg">{bookTitle}</DialogTitle><DialogDescription>Sample pages</DialogDescription>
  <div className="flex justify-between items-center"><span className="text-sm text-muted-foreground">Page {current+1} of {samplePages.length}</span><Button variant="paper" size="icon" title={zoom?'Zoom out':'Zoom in'} aria-label={zoom?'Zoom out':'Zoom in'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut/>:<ZoomIn/>}</Button></div>
  <div className="overflow-auto min-h-0 bg-muted/30" onTouchStart={e=>{touch.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(!zoom&&touch.current!==null){const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>50)move(dx<0?1:-1);}touch.current=null;}}><img key={selected.src} src={selected.src} alt={selected.alt} className={zoom?'w-[150%] max-w-none':'w-full max-h-[62dvh] object-contain'} /></div>
  <div className="flex justify-between gap-2"><Button variant="paper" aria-label="Previous sample page" disabled={samplePages.length<=1} onClick={()=>move(-1)}><ChevronLeft/>Previous</Button><Button variant="paper" aria-label="Next sample page" disabled={samplePages.length<=1} onClick={()=>move(1)}>Next<ChevronRight/></Button></div>
 </DialogContent></Dialog>;
}
