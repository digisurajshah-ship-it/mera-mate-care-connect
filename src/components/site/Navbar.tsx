import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/mera-mate-logo.png";


const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/availability", label: "Availability" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-border/40">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logo} alt="Mera Mate" className="h-14 md:h-16 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link to="/" activeOptions={{ exact: true }} className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-smooth" activeProps={{ className: "text-foreground" }}>Home</Link>
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-smooth">
                Services <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
                  >
                    <div className="w-[620px] rounded-2xl bg-card shadow-elevated border border-border overflow-hidden grid grid-cols-[1fr_180px]">
                      <div className="p-4">
                        <Link to="/services" className="group flex items-center justify-between rounded-lg bg-accent px-3 py-2 hover:bg-accent-glow transition-smooth mb-2">
                          <div>
                            <div className="font-display text-sm font-semibold text-foreground">All services</div>
                            <div className="text-[10px] text-foreground/70 mt-0.5">Browse our full care catalog</div>
                          </div>
                          <span className="text-[10px] font-semibold text-foreground group-hover:translate-x-0.5 transition-smooth">Overview →</span>
                        </Link>
                        <div className="grid grid-cols-2 gap-1">

                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              to="/services/$service"
                              params={{ service: s.slug }}
                              className="group flex items-start gap-2 rounded-lg p-2 hover:bg-secondary/10 border border-transparent hover:border-border transition-smooth"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-smooth">
                                <s.icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-foreground">{s.name}</div>
                                <div className="text-[10px] text-muted-foreground line-clamp-1 mt-0.5">{s.tagline}</div>
                              </div>

                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
                          alt="Caregiver with senior"
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="eager"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/70 to-primary-deep/20" />
                        <div className="relative flex flex-col justify-end h-full p-3">
                          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-accent/20 backdrop-blur px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-accent-glow ring-1 ring-accent/30">
                            <span className="h-1 w-1 rounded-full bg-accent animate-pulse" /> 12-min
                          </span>
                          <p className="mt-2 font-display text-sm font-bold text-primary-foreground leading-tight">Care at your doorstep</p>
                          <p className="mt-1 text-[10px] text-primary-foreground/80 leading-relaxed">Verified mates, instant booking.</p>
                          <Link to="/book" className="mt-2.5 inline-flex items-center justify-center gap-1 rounded-full bg-accent px-3 py-1.5 text-[10px] font-semibold text-accent-foreground hover:bg-accent-glow transition-smooth">
                            Book a mate <ArrowRight className="h-2.5 w-2.5" />
                          </Link>

                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {NAV.slice(1).map((n) => (
              <Link key={n.to} to={n.to} className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-smooth" activeProps={{ className: "text-foreground" }}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            
            <Link to="/join-as-provider" className="text-sm font-medium text-foreground/80 hover:text-foreground px-3 py-2 transition-smooth">
              Join as provider
            </Link>
            <Link to="/book" className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-smooth">
              Book a mate
            </Link>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="lg:hidden overflow-hidden border-t border-border">
              <div className="px-4 py-4 space-y-1">
                
                {NAV.map((n) => (
                  <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-secondary">{n.label}</Link>
                ))}
                <Link to="/services" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-secondary">All services</Link>
                <Link to="/join-as-provider" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-secondary">Join as provider</Link>
                <Link to="/track" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-secondary">Track booking</Link>
                <Link to="/book" onClick={() => setOpen(false)} className="block mt-2 rounded-full bg-gradient-accent px-5 py-3 text-sm font-semibold text-accent-foreground text-center">Book a mate</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
