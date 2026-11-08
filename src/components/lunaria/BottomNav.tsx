import { Link } from "@tanstack/react-router";
import { BookHeart, Compass, Home, Layers } from "lucide-react";

import { LunariaMark } from "./Logo";

const linkBase =
  "flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-[10px] font-medium text-muted-foreground transition-colors";
const active = { className: "text-foreground" };

export function BottomNav() {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(env(safe-area-inset-bottom),12px)]"
    >
      <div className="glass-strong flex w-full max-w-md items-center gap-1 rounded-full px-2 py-1.5 shadow-soft">
        <Link to="/inicio" className={linkBase} activeProps={active}>
          <Home className="size-5" strokeWidth={1.6} />
          Inicio
        </Link>
        <Link to="/tarot" className={linkBase} activeProps={active}>
          <Layers className="size-5" strokeWidth={1.6} />
          Tarot
        </Link>
        <Link
          to="/chat"
          aria-label="Chat con LUNARIA"
          className="relative -mt-7 flex size-16 shrink-0 items-center justify-center rounded-full border border-silver/25 bg-background shadow-glow transition-transform active:scale-95"
          activeProps={{ className: "ring-2 ring-lavender/60" }}
        >
          <LunariaMark className="size-10" glow />
        </Link>
        <Link to="/manifestacion" className={linkBase} activeProps={active}>
          <BookHeart className="size-5" strokeWidth={1.6} />
          Diario
        </Link>
        <Link to="/explorar" className={linkBase} activeProps={active}>
          <Compass className="size-5" strokeWidth={1.6} />
          Explorar
        </Link>
      </div>
    </nav>
  );
}
