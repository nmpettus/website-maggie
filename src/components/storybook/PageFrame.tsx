import type { ReactNode } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/sections/Footer';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';
export default function PageFrame({title,description,children}: {title:string;description:string;children:ReactNode}) {
 useSEO({title:`${title} | Books by Maggie`,description,keywords:['Books by Maggie','Christian children’s books',title]});
 return <><Navigation /><main className="pt-28"><header className="container px-6 pt-5 pb-10"><Link to="/" className="inline-flex items-center gap-2 text-secondary text-sm font-bold mb-8"><ArrowLeft className="h-4 w-4" /> Return to Home</Link><p className="storybook-eyebrow">Books by Maggie</p><h1 className="text-4xl md:text-5xl mt-3 mb-4">{title}</h1><p className="max-w-2xl text-lg text-muted-foreground">{description}</p></header>{children}</main><Footer /></>;
}
