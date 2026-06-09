import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTABanner({
  title = "Ready to book your mate?",
  subtitle = "Join thousands of Indian families who trust Mera Mate for at-home healthcare. Verified caregivers, transparent pricing, real-time tracking.",
}: { title?: string; subtitle?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-primary-foreground shadow-3d">
        <div className="absolute inset-0 hex-bg opacity-60" />
        <div className="absolute -top-32 -right-32 blob bg-accent/40 h-96 w-96" />
        <div className="relative grid gap-8 md:grid-cols-[1.6fr_1fr] items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-balance">{title}</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-xl">{subtitle}</p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3">
            <Link to="/book" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.02] transition-smooth">
              Book a mate now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/20 transition-smooth">
              Talk to our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
