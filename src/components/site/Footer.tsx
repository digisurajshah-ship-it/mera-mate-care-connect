import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/mera-mate-logo.png";
import { SERVICES } from "@/lib/services-data";

export function Footer() {
  return (
    <footer className="relative mt-32 text-secondary-foreground overflow-hidden" style={{ background: "linear-gradient(135deg, oklch(0.24 0.06 155) 0%, oklch(0.20 0.05 155) 60%, oklch(0.22 0.06 160) 100%)" }}>
      <div className="absolute inset-0 hex-bg opacity-20" />
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="blob bg-accent/15 h-72 w-72 -top-20 -right-20" />
      <div className="blob bg-primary-glow/10 h-80 w-80 -bottom-24 -left-16" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 shadow-soft ring-1 ring-accent/30">
              <img src={logo} alt="Mera Mate" className="h-16 w-auto" />
            </Link>
            <div className="mt-3 text-xs uppercase tracking-[0.2em] text-accent">Healthcare on demand · India</div>
            <p className="mt-6 text-sm text-secondary-foreground/80 max-w-sm leading-relaxed">
              On-demand physiotherapists, dietitians, nutritionists, caregivers and attendants across every Indian metro. Police-checked, council-registered, GPS-tracked, OTP-verified.
            </p>
            <div className="mt-6 space-y-3 text-sm text-secondary-foreground/85">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /><span>Level 8, Statesman House, Barakhamba Road, New Delhi 110001</span></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /><span>1300 MERA MATE (+91 70000 62726)</span></div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /><span>hello@meramate.in</span></div>
            </div>
          </div>


          <div>
            <div className="font-semibold mb-4 text-white">Services</div>
            <ul className="space-y-2 text-sm text-secondary-foreground/75">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$service" params={{ service: s.slug }} className="hover:text-accent transition-smooth">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-4 text-white">Company</div>
            <ul className="space-y-2 text-sm text-secondary-foreground/75">
              <li><Link to="/about" className="hover:text-accent transition-smooth">About us</Link></li>
              <li><Link to="/careers" className="hover:text-accent transition-smooth">Careers</Link></li>
              <li><Link to="/pricing" className="hover:text-accent transition-smooth">Pricing</Link></li>
              <li><Link to="/join-as-provider" className="hover:text-accent transition-smooth">Join as provider</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-smooth">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-4 text-white">Resources</div>
            <ul className="space-y-2 text-sm text-secondary-foreground/75">
              <li><Link to="/faq" className="hover:text-accent transition-smooth">FAQ</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition-smooth">Blog</Link></li>
              <li><Link to="/track" className="hover:text-accent transition-smooth">Track a booking</Link></li>
              <li><Link to="/book" className="hover:text-accent transition-smooth">Book now</Link></li>
              <li><Link to="/privacy" className="hover:text-accent transition-smooth">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-smooth">Terms</Link></li>
            </ul>
          </div>
        </div>


        <div className="mt-16 pt-8 border-t border-secondary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-foreground/70">
          <div>© {new Date().getFullYear()} Mera Mate Pvt Ltd · CIN U85100MH2024PTC000001 · GSTIN 27ABCDE1234F1Z5 · MoHFW-compliant Healthcare Aggregator</div>
          <div className="flex gap-6">
            <span>Made with care in Delhi 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
