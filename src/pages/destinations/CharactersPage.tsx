import PageFrame from '@/components/storybook/PageFrame';
import MeetMaggie from '@/components/sections/MeetMaggie';
import { characters } from '@/components/storybook/content';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export default function CharactersPage(){return <PageFrame title="Meet your new storybook friends." description="A curious puppy, a brave little companion, a bright young thinker and a clever robot. Every friend has a story."><div className="container px-6 grid md:grid-cols-2 gap-x-12 gap-y-10 pb-16">{characters.map(c=><article key={c.name} className="flex flex-col sm:flex-row gap-5 items-center"><img src={c.image} alt={c.name} className="w-40 h-48 object-contain"/><div><h2 className="text-3xl">{c.name}</h2><p className="font-bold text-secondary mt-2">{c.role}</p><p className="text-muted-foreground mt-3 mb-3">{c.description}</p><Button variant="link" asChild className="p-0"><Link to={c.to}>Meet {c.name}<ArrowUpRight/></Link></Button></div></article>)}</div><MeetMaggie/></PageFrame>;}
