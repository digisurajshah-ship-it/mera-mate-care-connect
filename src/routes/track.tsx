import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { useState } from "react";
import { MapPin, KeyRound, Phone, MessageCircle, Star, CheckCircle2 } from "lucide-react";
import { PageHero, Section } from "@/components/site/Section";
import trackingImg from "@/assets/tracking-3d.jpg";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track your mate — Live GPS & OTP verification | Mera Mate" },
      { name: "description", content: "Track your Mera Mate professional's live arrival on the map and verify with a one-time code on arrival. Just like ride-hailing — for healthcare." },
      { property: "og:title", content: "Track your booking" },
      { property: "og:description", content: "Live GPS tracking and OTP verification for every visit." },
      { property: "og:url", content: "/track" },
    ],
    links: [{ rel: "canonical", href: "/track" }],
  }),
  component: TrackPage,
});

function TrackPage() {
  const [verified, setVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const correctOtp = "4821";
  return (
    <>
      <PageHero image={BANNERS.track} eyebrow="Live tracking" title="Sarah is on her way." lead="Estimated arrival 6 minutes · 1.2 km · Caregiver — Home Care" />

      <Section className="mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div className="relative rounded-3xl overflow-hidden shadow-3d border border-border">
          <img src={trackingImg} alt="Live tracking map" className="w-full h-auto object-cover" loading="lazy" />
          <div className="absolute top-6 left-6 rounded-2xl glass p-4 shadow-elevated">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
                <span className="absolute inset-0 rounded-full bg-accent/40 animate-pulse-ring" />
                <MapPin className="h-4 w-4 text-accent relative" />
              </span>
              <div>
                <div className="text-xs text-foreground/60">ETA</div>
                <div className="text-sm font-semibold text-foreground">6 minutes</div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-3xl bg-card border border-border/60 p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-primary-deep text-primary-foreground flex items-center justify-center font-display text-xl font-bold">SM</div>
              <div>
                <div className="font-display text-lg font-semibold">Sarah Mitchell</div>
                <div className="text-xs text-muted-foreground">GNM Geriatric Care · 4 yrs</div>
                <div className="flex items-center gap-1 mt-1 text-xs"><Star className="h-3.5 w-3.5 fill-accent text-accent" /> 4.95 · 312 visits</div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <a href="tel:+61400000000" className="flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth"><Phone className="h-4 w-4" /> Call</a>
              <button className="flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-smooth"><MessageCircle className="h-4 w-4" /> Chat</button>
            </div>
          </div>

          <div className="rounded-3xl bg-primary-deep p-6 text-primary-foreground shadow-3d">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-glow"><KeyRound className="h-4 w-4" /> OTP cross-verification</div>
            <p className="mt-3 text-sm text-primary-foreground/80">When Sarah arrives, ask her for her 4-digit code and enter it below. She will then confirm your code in her app.</p>
            <div className="mt-5 rounded-2xl bg-primary-foreground/10 backdrop-blur p-4 text-center">
              <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">Your code</div>
              <div className="font-mono text-3xl font-bold tracking-[0.4em] text-accent mt-1">2 8 4 7</div>
            </div>
            {!verified ? (
              <form onSubmit={(e) => { e.preventDefault(); if (otp === correctOtp) setVerified(true); }}>
                <label className="block mt-5">
                  <span className="text-xs uppercase tracking-wider text-primary-foreground/60">Enter Sarah's code (try 4821)</span>
                  <input value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={4} className="mt-1.5 w-full rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-accent placeholder-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="– – – –" />
                </label>
                <button type="submit" className="mt-4 w-full rounded-full bg-accent text-accent-foreground py-3 text-sm font-semibold hover:scale-[1.02] transition-smooth">Verify & start visit</button>
              </form>
            ) : (
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-accent/20 border border-accent/40 p-4">
                <CheckCircle2 className="h-6 w-6 text-accent" />
                <div>
                  <div className="font-semibold">Verified — visit started</div>
                  <div className="text-xs text-primary-foreground/70">Care commenced.</div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </Section>
      <div className="h-32" />
    </>
  );
}
