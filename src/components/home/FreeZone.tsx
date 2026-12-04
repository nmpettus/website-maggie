import { Link } from "react-router-dom";
import { Gamepad2, BookOpen, Palette, Compass, Wand2, Crown, Waypoints, Sprout } from "lucide-react";

const GAMES = [
  { name: "Pilgrim's Progress", href: "https://booksbymaggie.com/pilgrim", Icon: Compass },
  { name: "Wonderland", href: "https://booksbymaggie.com/wonderland", Icon: Wand2 },
  { name: "Princess and the Goblin", href: "https://booksbymaggie.com/princess", Icon: Crown },
  { name: "Sacred Labyrinth", href: "https://maggie-s-sacred-labyrinth.ai.studio", Icon: Waypoints },
  { name: "Word Meadow", href: "https://booksbymaggie.com/word", Icon: Sprout },
];

export default function FreeZone() {
  const card = "rounded-3xl p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col";
  return (
    <section id="games" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground">Play & Read Free</h2>
        <p className="text-center mt-3 text-lg text-muted-foreground mb-10">Games, stories and coloring pages for curious kids.</p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className={`${card} bg-accent/25`}>
            <Gamepad2 className="h-10 w-10 text-foreground" />
            <h3 className="mt-4 text-2xl font-bold text-foreground">Free Games</h3>
            <p className="text-muted-foreground mt-1 mb-4">Pick an adventure — for a limited time!</p>
            <div className="flex flex-col gap-2 mt-auto">
              {GAMES.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-card px-4 py-2 font-bold text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                  <Icon className="h-4 w-4" /> {name} <span className="ml-auto text-sm">Play Now →</span>
                </a>
              ))}
              <Link to="/pilgrim-game" className="text-sm font-bold text-primary hover:underline mt-1">Pilgrim's Progress details & download</Link>
            </div>
          </div>
          <Link to="/online-library" className={`${card} bg-secondary`}>
            <BookOpen className="h-10 w-10 text-primary" />
            <h3 className="mt-4 text-2xl font-bold text-foreground">Read Free Online Stories</h3>
            <p className="text-muted-foreground mt-1">Free Maggie books you can read right in your browser.</p>
            <span className="mt-auto pt-6 inline-flex self-start rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold">Start Reading</span>
          </Link>
          <a href="#activities" onClick={(e) => { e.preventDefault(); document.getElementById("activities")?.scrollIntoView({ behavior: "smooth" }); }} className={`${card} bg-rose-light`}>
            <Palette className="h-10 w-10 text-rose" />
            <h3 className="mt-4 text-2xl font-bold text-foreground">Printable Coloring Pages</h3>
            <p className="text-muted-foreground mt-1">Coloring pages, mazes and word searches to print at home.</p>
            <span className="mt-auto pt-6 inline-flex self-start rounded-full bg-rose text-foreground px-6 py-3 font-bold">Download Free</span>
          </a>
        </div>
      </div>
    </section>
  );
}
