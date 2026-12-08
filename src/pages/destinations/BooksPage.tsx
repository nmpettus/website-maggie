import PageFrame from '@/components/storybook/PageFrame';
import Books from '@/components/sections/Books';
import { Link } from 'react-router-dom';
import { Gift, ArrowRight } from 'lucide-react';
export default function BooksPage(){return <PageFrame title="Maggie's Bookshelf" description="A story for every curious heart. Explore Bible adventures, family favorites and discoveries with Maggie and her friends."><div className="container px-6"><Link to="/giveaway" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-6 text-foreground"><span className="inline-flex items-center gap-3 text-xl font-bold"><Gift className="text-secondary" /> Win a Maggie book</span><span className="inline-flex items-center gap-2 font-semibold">Visit the book giveaway <ArrowRight className="h-5 w-5" /></span></Link></div><Books /></PageFrame>;}
