import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { characters } from './content';
export default function CharacterStrip() {
  return <section id="friends" className="py-16 md:py-20 bg-sky/30">
    <div className="container px-6"><div className="flex flex-wrap justify-between items-end gap-5 mb-10"><div><p className="storybook-eyebrow">A whole little world of friends</p><h2 className="text-3xl md:text-4xl mt-3">Small paws. Big adventures.</h2></div><Link className="inline-flex items-center gap-2 text-secondary font-bold" to="/characters">Meet everyone <ArrowUpRight className="h-4 w-4" /></Link></div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{characters.map(c=><Link key={c.name} to={c.to} className="group text-center"><div className="h-44 md:h-52 flex items-center justify-center"><img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:-translate-y-3 motion-reduce:transform-none" /></div><h3 className="text-2xl mt-4">{c.name}</h3><p className="text-sm text-muted-foreground mt-1">{c.role}</p></Link>)}</div></div>
  </section>;
}
