import { useState } from "react";
import { X, Sparkles } from "lucide-react";

const KEY = "announce-gllh-dismissed";

export default function AnnouncementBar() {
  const [open, setOpen] = useState(() => typeof window === "undefined" || localStorage.getItem(KEY) !== "1");
  if (!open) return null;
  return (
    <div className="relative bg-accent text-accent-foreground text-sm md:text-base font-bold">
      <a href="https://a.co/d/04VDSUkx" target="_blank" rel="noopener noreferrer" className="block text-center px-10 py-2 hover:underline">
        <Sparkles className="inline h-4 w-4 mr-1 -mt-0.5" /> New Release: God's Love for Little Hearts — Order Now on Amazon →
      </a>
      <button aria-label="Close announcement" onClick={() => { localStorage.setItem(KEY, "1"); setOpen(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-foreground/10">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
