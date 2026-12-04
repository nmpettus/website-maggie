import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, BookOpen, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const StorybookScene = lazy(() => import("@/components/hero3d/StorybookScene"));

function canUse3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if ((navigator.hardwareConcurrency || 4) <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

const Fallback = () => (
  <div className="w-full h-full flex items-center justify-center">
    <img src="/lovable-uploads/MaggieNewNBP.png" alt="Maggie the Yorkie" className="max-h-[80%] w-auto object-contain drop-shadow-2xl" />
  </div>
);

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero3D() {
  const [use3D, setUse3D] = useState<boolean | null>(null);
  useEffect(() => setUse3D(canUse3D()), []);
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-background via-secondary/60 to-background">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-7rem)] py-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 text-foreground px-4 py-1.5 text-sm font-bold border border-accent/40">
            <Sparkles className="h-4 w-4 text-accent" /> Faith, Fun & Adventures for Young Hearts
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-tight text-foreground">
            Stories That Grow <span className="text-primary">Faith</span>, <span className="text-accent">Curiosity</span> & <span className="text-rose">Kindness</span>
          </h1>
          <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-xl">
            Join Maggie, Matteo, Riley and Artie on heartwarming Bible adventures, holiday tales, and kid-friendly discoveries.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" onClick={() => scrollTo("books")} className="h-14 px-8 rounded-full text-lg font-extrabold bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
              <BookOpen className="mr-2 h-5 w-5" /> Explore the Books
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("games")} className="h-14 px-8 rounded-full text-lg font-bold border-2 border-primary text-primary bg-card/70 hover:bg-secondary">
              <Gamepad2 className="mr-2 h-5 w-5" /> Play Free Games
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Want more? <Link to="/join" className="font-bold text-primary underline-offset-4 hover:underline">Join Maggie's Clubhouse</Link>
          </p>
        </motion.div>
        <div className="relative h-[360px] md:h-[520px] lg:h-[600px]">
          {use3D === null ? null : use3D ? (
            <Suspense fallback={<Fallback />}><StorybookScene /></Suspense>
          ) : <Fallback />}
        </div>
      </div>
    </section>
  );
}
