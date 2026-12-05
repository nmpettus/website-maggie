import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ShoppingCart, Eye, Download, ExternalLink, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SamplePage } from '@/data/bookReviews';
import { bookRoutes } from '@/components/storybook/content';
interface BookCardProps {
 coverImage:string; title:string; languages:string[]; languageLinks?:{language:string;url:string}[]; description:string;reviewCount:number;amazonLink:string;kindleLink:string;appleBooksLink?:string;bookId:string;isNew?:boolean;comingSoon?:boolean;isFree?:boolean;pdfDownloadUrl?:string;samplePages?:SamplePage[];
 onOpenReviews:(id:string,title:string)=>void;onImageClick:(src:string)=>void;onOpenSample:(id:string,title:string)=>void;compact?:boolean;
}
export default function BookCard(b:BookCardProps){
 const route=bookRoutes[b.bookId];
 if(b.compact&&route) return <Card className="group rounded-2xl overflow-hidden bg-card shadow-elegant motion-safe:hover:-translate-y-1 transition-transform duration-300 flex flex-col h-full">
  <Link to={route} className="relative bg-muted/40 p-6 block" aria-label={`See details for ${b.title}`}><div className="absolute top-3 left-3 z-10">{b.isNew?<Badge className="bg-rose text-primary-foreground">New Release</Badge>:null}</div><img loading="lazy" src={b.coverImage} alt={`${b.title} book cover`} className="w-full h-64 object-contain shadow-book transition-transform duration-500 motion-safe:group-hover:rotate-2"/></Link>
  <CardContent className="p-5 flex flex-col flex-1 gap-3"><h3 className="text-lg">{b.title.replace(/MAGGIE/g,'Maggie')}</h3>
   <div className="grid gap-2 mt-auto">{b.amazonLink&&<Button asChild variant="storybook"><a href={b.amazonLink} target="_blank" rel="noopener noreferrer"><ShoppingCart/>See on Amazon<ExternalLink/></a></Button>}<Button asChild variant="paper"><Link to={route}><Eye/>Details &amp; Sample Pages</Link></Button></div>
  </CardContent></Card>;
 return <Card className="group rounded-2xl overflow-hidden bg-card shadow-elegant motion-safe:hover:-translate-y-1 transition-transform duration-300 flex flex-col h-full">
  <div className="relative bg-muted/40 p-6"><div className="absolute top-3 left-3 z-10">{b.isFree?<Badge className="bg-accent text-accent-foreground">Free</Badge>:b.comingSoon?<Badge>Coming Soon</Badge>:b.isNew?<Badge className="bg-rose text-primary-foreground">New Release</Badge>:null}</div>
   <Button variant="ghost" className="w-full h-64 p-0 hover:bg-transparent" onClick={()=>b.onImageClick(b.coverImage)} aria-label={`Enlarge ${b.title} cover`}><img loading="lazy" src={b.coverImage} alt={`${b.title} book cover`} className="w-full h-full object-contain shadow-book transition-transform duration-500 motion-safe:group-hover:rotate-2"/></Button>
  </div>
  <CardContent className="p-6 flex flex-col flex-1"><h3 className="text-xl mb-3">{b.title.replace(/MAGGIE/g,'Maggie')}</h3><p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">{b.description}</p>
   {b.languageLinks&&b.languageLinks.length>0&&<div className="flex flex-wrap gap-2 mb-4">{b.languageLinks.map(l=><Button key={l.language} variant="link" size="sm" asChild className="p-0 h-auto"><a href={l.url} target="_blank" rel="noopener noreferrer"><Globe/>{l.language}</a></Button>)}</div>}
   {b.reviewCount>0&&<Button variant="link" size="sm" className="self-start p-0 mb-3 h-auto" onClick={()=>b.onOpenReviews(b.bookId,b.title)}>Read reviews ({b.reviewCount})</Button>}
   <div className="grid gap-2 mt-auto">
    {b.bookId==='bible-heroes'?<Button asChild variant="storybook"><a href="https://booksbymaggie.com/heroes" target="_blank" rel="noopener noreferrer"><BookOpen/>Read Online</a></Button>:b.isFree&&b.pdfDownloadUrl?<Button asChild variant="storybook"><a href={b.pdfDownloadUrl.replace(/^\.\//,'/')} target="_blank" rel="noopener noreferrer"><Download/>Download Free PDF</a></Button>:b.amazonLink?<Button asChild variant="storybook"><a href={b.amazonLink} target="_blank" rel="noopener noreferrer"><ShoppingCart/>Buy on Amazon<ExternalLink/></a></Button>:null}
    <div className="flex flex-wrap gap-2">{b.kindleLink&&<Button asChild variant="paper" size="sm" className="flex-1"><a href={b.kindleLink} target="_blank" rel="noopener noreferrer">Kindle</a></Button>}{b.appleBooksLink&&<Button asChild variant="paper" size="sm" className="flex-1"><a href={b.appleBooksLink} target="_blank" rel="noopener noreferrer">Apple Books</a></Button>}</div>
    {b.samplePages&&b.samplePages.length>0&&<Button variant="paper" onClick={()=>b.onOpenSample(b.bookId,b.title)}><Eye/>Preview Sample Pages</Button>}
    {route&&<Button asChild variant="link"><Link to={route}>View Details<ExternalLink/></Link></Button>}
   </div>
  </CardContent>
 </Card>;
}
