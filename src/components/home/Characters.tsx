import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import rileyImg from "@/assets/riley.png";
import artieImg from "@/assets/artie.png";

const CHARACTERS = [
  { name: "Maggie", role: "The smartest Yorkie in the world", bio: "A curious, faith-filled pup who loves sharing Bible stories and solving mysteries.", img: "/lovable-uploads/MaggieNewNBP.png", to: "/about", tint: "bg-accent/20" },
  { name: "Matteo", role: "Maggie's loyal friend", bio: "Joins Maggie on Bible adventures and holiday tales, always ready to learn.", img: "/lovable-uploads/MatteoFront.png", to: "/matteo", tint: "bg-secondary" },
  { name: "Riley", role: "The tech-curious kid", bio: "Asks big questions about how computers learn, think and talk.", img: rileyImg, to: "/riley", tint: "bg-rose-light" },
  { name: "Artie", role: "The friendly AI robot", bio: "Riley's robot buddy who helps the team discover how AI works.", img: artieImg, to: "/artie", tint: "bg-sage-light" },
];

export default function Characters() {
  return (
    <section id="maggie" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-10">Meet the Characters</h2>
        <div className="flex gap-6 overflow-x-auto snap-x pb-4 md:grid md:grid-cols-4 md:overflow-visible">
          {CHARACTERS.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="snap-center shrink-0 w-64 md:w-auto">
              <Link to={c.to} className="group block rounded-3xl bg-card shadow-md hover:shadow-xl transition-shadow p-5 h-full">
                <div className={`rounded-2xl ${c.tint} aspect-square flex items-center justify-center overflow-hidden`}>
                  <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-foreground">{c.name}</h3>
                <p className="text-sm font-bold text-primary">{c.role}</p>
                <p className="mt-2 text-muted-foreground">{c.bio}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
