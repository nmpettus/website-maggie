import PageFrame from '@/components/storybook/PageFrame';
import GiveAway from '@/components/sections/GiveAway';
import Projects from '@/components/sections/Projects';
import Newsletter from '@/components/sections/NewsLetter';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
export default function ParentsPage(){return <PageFrame title="Little moments. Meaningful conversations." description="Stories and resources to share at bedtime, in your homeschool, or with your Sunday school class."><div className="container px-6 grid md:grid-cols-3 gap-8 pb-12">{[{title:'Read together',text:"Pause to ask questions, explore the illustrations and talk about God's love.",to:'/books',label:'Find a story'},{title:'Make something',text:'Bring a Bible story to life with coloring pages, mazes and printable activities.',to:'/free-downloads',label:'Free activities'},{title:'Listen along',text:"Maggie's Clubhouse brings the stories together with read-aloud narration.",to:'/join',label:"Explore the Clubhouse"}].map(item=><div key={item.title}><h2 className="text-2xl mb-3">{item.title}</h2><p className="text-muted-foreground mb-4">{item.text}</p><Button variant="paper" asChild><Link to={item.to}>{item.label}</Link></Button></div>)}</div><GiveAway/><Projects/><Newsletter/></PageFrame>;}
