import PageFrame from '@/components/storybook/PageFrame';
import Activities from '@/components/sections/Activities';
import Newsletter from '@/components/sections/NewsLetter';
import { Button } from '@/components/ui/button';
import { Download, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function DownloadsPage(){return <PageFrame title="A little creativity to take home." description="Free coloring pages, puzzles and Bible-story activities for family time, classrooms and Sunday school."><div className="container px-6 flex flex-wrap gap-3 pb-10"><Button asChild variant="storybook"><a href="/activities/coloring-pages.pdf" target="_blank" rel="noopener noreferrer"><Download/>Coloring Pages</a></Button><Button asChild variant="paper"><a href="/books/easter-story.pdf" target="_blank" rel="noopener noreferrer"><Download/>Free Easter Story</a></Button><Button asChild variant="paper"><Link to="/online-library"><BookOpen/>Read Free Stories</Link></Button></div><Activities/><Newsletter/></PageFrame>;}
