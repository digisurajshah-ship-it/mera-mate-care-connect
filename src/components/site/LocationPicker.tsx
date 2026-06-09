import { useEffect, useRef, useState } from "react";
import { MapPin, ChevronDown, Check, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelectedCity } from "@/hooks/use-selected-city";

type Props = { compact?: boolean };

export function LocationPicker({ compact = false }: Props) {
  const { city, cities, setCity } = useSelectedCity();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const filtered = cities.filter(
    (c) =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.stateName.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={
          compact
            ? "inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 backdrop-blur px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition-smooth"
            : "inline-flex items-center gap-2 rounded-full border border-border bg-card/70 backdrop-blur px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-secondary transition-smooth"
        }
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <MapPin className="h-3.5 w-3.5 text-accent" />
        <span className="truncate max-w-[120px]">{city ? city.name : "Choose city"}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-[320px] rounded-2xl border border-border bg-card shadow-elevated overflow-hidden"
            role="listbox"
          >
            <div className="border-b border-border/60 p-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search city or state…"
                  className="w-full rounded-lg bg-secondary/60 border border-border/60 pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{filtered.length} of {cities.length} serviceable cities</span>
                {city && (
                  <button
                    onClick={() => { setCity(null); setOpen(false); }}
                    className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                  >
                    <X className="h-3 w-3" /> Clear
                  </button>
                )}
              </div>
            </div>

            <ul className="max-h-[300px] overflow-auto py-1">
              {filtered.map((c) => {
                const selected = city?.slug === c.slug;
                return (
                  <li key={c.slug}>
                    <button
                      type="button"
                      onClick={() => { setCity(c.slug); setOpen(false); setQ(""); }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-secondary transition-smooth ${selected ? "bg-accent/5" : ""}`}
                      role="option"
                      aria-selected={selected}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground truncate">{c.name}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {c.stateName} · {c.mates.toLocaleString("en-IN")} mates · {c.liveNow} live now
                        </div>
                      </div>
                      {selected ? (
                        <Check className="h-4 w-4 text-accent shrink-0" />
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-accent shrink-0">{c.state}</span>
                      )}
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-xs text-muted-foreground">
                  We're not live there yet. Join the waitlist on the contact page.
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
