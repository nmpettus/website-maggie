import PageFrame from '@/components/storybook/PageFrame';
import { gameLinks } from '@/components/storybook/content';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Games from '@/components/sections/Games';
export default function GamesPage(){return <PageFrame title="Let the adventures begin." description="Choose a world, bring your curiosity, and join Maggie and her friends."><div className="container px-6 pb-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">{gameLinks.map(g=><article key={g.name} className="rounded-2xl border bg-card overflow-hidden shadow-elegant"><div className="bg-sky/30 h-44 flex items-center justify-center relative"><img src={g.image} alt="" className="h-36 w-36 object-contain"/><g.Icon className="h-10 w-10 text-secondary absolute left-5 top-5"/></div><div className="p-6"><h2 className="text-2xl mb-3">{g.name}</h2><p className="text-muted-foreground mb-5 min-h-12">{g.description}</p><Button variant="storybook" asChild><a href={g.href} target="_blank" rel="noopener noreferrer">{g.limited?'Play Now — Limited Time':'Play Now'}<ArrowUpRight/></a></Button>{g.limited&&<Button asChild variant="link" className="mt-2 p-0 block"><Link to="/pilgrim-game">Game details & how to play</Link></Button>}</div></article>)}</div><Games/></PageFrame>;}
