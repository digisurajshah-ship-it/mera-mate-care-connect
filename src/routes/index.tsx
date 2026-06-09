import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());
  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [inView, to, duration, count]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock,
  Star,
  CheckCircle2,
  Smartphone,
  KeyRound,
  Zap,
  Heart,
  Award,
  Users,
  Phone,
  Sparkles,
  Activity,
  Apple,
  Salad,
  UserPlus,
  HandHeart,
  Stethoscope,
  PlayCircle,
  Quote,
  Timer,
  ClipboardList,
  UserCheck,
  HeartHandshake,
  Target,
  Eye,
} from "lucide-react";
import { BANNERS } from "@/lib/banners";
import { SERVICES } from "@/lib/services-data";
import { Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { HOME_SEO } from "@/lib/seo-copy";
import homeHeroBanner from "@/assets/home-hero-banner.jpg";

const heroImg = homeHeroBanner;
const trackingImg = BANNERS.showcase.appPhone;
const physioImg = BANNERS.showcase.physio;
const dietitianImg = BANNERS.showcase.dietitian;
const attendantImg = BANNERS.showcase.attendant;
const elderImg = BANNERS.showcase.elder;
const appImg = BANNERS.showcase.appPhone;
const mumbaiImg = BANNERS.showcase.mumbai;
import teamImg from "@/assets/team-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mera Mate — On-demand healthcare across India" },
      {
        name: "description",
        content:
          "Book verified caregivers, physios, dietitians, attendants and elder-care specialists in minutes. GPS tracking, OTP verification, Insurance-ready. Delhi · Noida · Greater Noida · Gurgaon.",
      },
      {
        name: "keywords",
        content:
          "home healthcare india, home physiotherapy mumbai, dietitian delhi, caregiver bengaluru, elder care, patient attendant, mobile healthcare",
      },
      { property: "og:title", content: "Mera Mate — On-demand healthcare across India" },
      {
        property: "og:description",
        content: "Verified caregivers, physios, dietitians and attendants at your door. GPS-tracked, OTP-verified.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const SHOWCASE = [
  { img: physioImg, slug: "physiotherapy", title: "In-home Physiotherapy", tag: "Rehab & mobility", icon: Activity },
  { img: dietitianImg, slug: "dietitian", title: "Clinical Dietitians", tag: "Medical nutrition", icon: Apple },
  {
    img: attendantImg,
    slug: "home-nursing",
    title: "Home Nursing Care",
    tag: "ICU • injections • wound",
    icon: HandHeart,
  },
  {
    img: elderImg,
    slug: "caregiver",
    title: "Attendants & Caregivers",
    tag: "Elderly • dementia • night",
    icon: Heart,
  },
];

const CITIES = [
  { name: "Delhi", state: "DL", mates: "980+", suburbs: 268 },
  { name: "Gurgaon", state: "HR", mates: "640+", suburbs: 168 },
  { name: "Noida", state: "UP", mates: "520+", suburbs: 142 },
  { name: "Greater Noida", state: "UP", mates: "280+", suburbs: 96 },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-primary-deep text-primary-foreground isolate">
        <img src={heroImg} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep/85 via-primary-deep/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-32 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> Expert home healthcare ·
              Delhi NCR · 12-minute promise
            </div>
            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              Hospital-grade care. <span className="text-accent">At your doorstep.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/80 leading-relaxed">
              Physiotherapy, ICU setup, nursing procedures, doctor visits, elderly care, attendants, dietitians,
              vaccinations, diagnostics and medical equipment on rent — delivered by verified, council-registered
              professionals. GPS-tracked, OTP-verified, insurance-ready.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.03] transition-smooth"
              >
                Book a mate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold hover:bg-primary-foreground/20 transition-smooth"
              >
                <PlayCircle className="h-4 w-4" /> Watch how it works
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { v: "12,000+", l: "Visits delivered" },
                { v: "4.9★", l: "Average rating" },
                { v: "12 min", l: "Avg response" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold text-accent">{s.v}</div>
                  <div className="text-xs text-primary-foreground/60 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <Section className="-mt-12 relative z-10">
        <div className="rounded-2xl bg-card shadow-elevated p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: ShieldCheck, label: "Police-checked & insured" },
            { icon: MapPin, label: "Live GPS tracking" },
            { icon: KeyRound, label: "OTP cross-verification" },
            { icon: Star, label: "Council-registered professionals" },
          ].map((t) => (
            <div key={t.label} className="flex flex-col items-center gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <t.icon className="h-5 w-5" />
              </span>
              <div className="text-sm font-semibold text-foreground">{t.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ABOUT US */}
      <Section className="mt-24">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-3d aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src={teamImg}
                alt="The Mera Mate care team"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:-right-8 rounded-2xl bg-card shadow-elevated p-5 w-48 hidden sm:block">
              <div className="flex items-center gap-2 text-accent">
                <Heart className="h-5 w-5 fill-accent" />
                <span className="font-display text-2xl font-bold text-foreground">50k+</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Families cared for across India</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Eyebrow>About Mera Mate</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Built on trust. Powered by <span className="text-accent">care.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Mera Mate is India's on-demand healthcare network — connecting families with verified physiotherapists,
              dietitians, caregivers and elder-care specialists in minutes. We bring hospital-grade care home, with the
              convenience of a ride-hailing app and the warmth of a family friend.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  t: "Rigorously verified",
                  d: "Police checks, council registration & insurance on every mate.",
                },
                {
                  icon: HeartHandshake,
                  t: "Human-first care",
                  d: "Empathetic professionals trained in dignity and respect.",
                },
                { icon: Zap, t: "12-minute response", d: "India's fastest verified-care dispatch network." },
                { icon: Award, t: "Trusted by 50k+ families", d: "Highest-rated home-healthcare platform in India." },
              ].map((f) => (
                <div key={f.t} className="rounded-2xl bg-gradient-card border border-border/60 p-5 shadow-soft">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div className="mt-3 font-semibold text-foreground">{f.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground hover:bg-accent-glow transition-smooth"
              >
                Our story <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground hover:bg-accent-glow transition-smooth"
              >
                Careers
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* MISSION · VISION · VALUES */}
      <Section className="mt-24">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>What drives us</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Our mission, vision &amp; <span className="text-accent">values</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Three principles guide every visit, every match and every mate we welcome onto the platform.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: Target,
              tag: "Mission",
              title: "Make trusted care reachable in minutes.",
              desc: "Deliver verified, council-registered healthcare to every Indian doorstep — fast, affordable and dignified.",
              accent: "from-accent/20 to-accent/0",
            },
            {
              icon: Eye,
              tag: "Vision",
              title: "A India where quality care is never out of reach.",
              desc: "Build the largest, safest and most loved home-healthcare network across every metro and tier-2 city by 2030.",
              accent: "from-primary/20 to-primary/0",
            },
            {
              icon: HeartHandshake,
              tag: "Values",
              title: "Trust · Empathy · Excellence.",
              desc: "We screen every mate, listen to every family, and hold ourselves to clinical-grade standards on every single visit.",
              accent: "from-accent/20 to-primary/0",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative rounded-3xl bg-card border border-border/60 p-8 shadow-soft hover:shadow-elevated transition-smooth overflow-hidden"
            >
              <div
                className={`absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${item.accent} blur-2xl opacity-70 group-hover:opacity-100 transition-smooth`}
              />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
                  <item.icon className="h-7 w-7" />
                </span>
                <div className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">{item.tag}</div>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground text-balance leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CONNECTING HEARTS — AI matching visualization */}
      <Section className="mt-32 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
            Connecting <span className="text-accent italic">Hearts</span> in Real Time
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground">
            Watch how our <span className="font-semibold text-accent">AI</span> matches your family with the perfect
            caregiver instantly, intelligently, and with care.
          </p>
        </div>

        {/* Two-card matching display */}
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-8 items-center max-w-6xl mx-auto">
          {/* Family card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl bg-card ring-2 ring-primary/30 p-6 shadow-3d"
          >
            <div className="absolute -top-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
              <CheckCircle2 className="h-3 w-3" /> Matched
            </div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <Users className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <div className="font-display text-lg font-bold">Your Family</div>
                <div className="text-xs text-muted-foreground">Care request #1847</div>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-border">
              <div className="text-[10px] font-bold tracking-widest text-muted-foreground mb-3">REQUIREMENTS</div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex justify-between">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" /> Location
                  </span>
                  <span className="font-semibold">South Delhi</span>
                </li>
                <li className="flex justify-between">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" /> Schedule
                  </span>
                  <span className="font-semibold">24/7 Live-in</span>
                </li>
                <li className="flex justify-between">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Heart className="h-4 w-4" /> Type
                  </span>
                  <span className="font-semibold">Elderly Care</span>
                </li>
                <li className="flex justify-between">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Sparkles className="h-4 w-4" /> Language
                  </span>
                  <span className="font-semibold">Hindi & English</span>
                </li>
              </ul>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "70%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="h-full bg-accent"
                  />
                </div>
                <span className="text-xs font-bold text-accent">Urgent</span>
              </div>
            </div>
          </motion.div>

          {/* Center connector */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/30 blur-xl animate-pulse" />
              <div className="relative h-24 w-24 rounded-full bg-primary flex items-center justify-center shadow-3d">
                <CheckCircle2 className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>
            <div className="text-accent font-semibold text-sm whitespace-nowrap">Connection secured ✓</div>
            <div className="rounded-xl bg-card ring-1 ring-border px-5 py-3 text-center">
              <div className="text-[10px] font-bold tracking-widest text-muted-foreground">Match Score</div>
              <div className="font-display text-3xl font-bold text-primary">
                <CountUp to={98} />
                <span className="text-primary">%</span>
              </div>
              <div className="flex justify-center gap-0.5 mt-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`h-1.5 w-1.5 rounded-full ${i <= 5 ? "bg-accent" : "bg-muted"}`} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Caregiver card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl bg-card ring-2 ring-accent/40 p-6 shadow-3d"
          >
            <div className="absolute -top-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground animate-pulse" /> Online
            </div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full bg-accent/15 flex items-center justify-center">
                <Stethoscope className="h-6 w-6 text-accent" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-primary ring-2 ring-card" />
              </div>
              <div>
                <div className="font-display text-lg font-bold">Priya Sharma</div>
                <div className="text-xs text-muted-foreground">RN · 8 yrs exp</div>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-border">
              <div className="text-[10px] font-bold tracking-widest text-muted-foreground mb-3">PROFILE</div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-muted-foreground" /> Police Verified
                </li>
                <li className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-muted-foreground" /> 4.9★ · 120+ families
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" /> 2.3 km away
                </li>
                <li className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-muted-foreground" /> Available now
                </li>
              </ul>
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Compatibility</span>
                  <span className="font-bold text-accent">Excellent</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "98%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mt-14 max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute top-5 left-[12.5%] right-[12.5%] h-0.5 bg-accent/40" />
            <div className="grid grid-cols-4 gap-2 relative">
              {[
                { icon: CheckCircle2, label: "Request Sent" },
                { icon: CheckCircle2, label: "AI Scanning" },
                { icon: CheckCircle2, label: "Match Found" },
                { icon: CheckCircle2, label: "Connected", active: true },
              ].map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center shadow-md ring-4 ring-background">
                    <step.icon className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div
                    className={`text-xs font-semibold text-center ${step.active ? "text-accent" : "text-foreground"}`}
                  >
                    {step.label}
                  </div>
                  {step.active && (
                    <div className="flex gap-0.5">
                      <span className="h-1 w-1 rounded-full bg-accent animate-pulse" />
                      <span className="h-1 w-1 rounded-full bg-accent animate-pulse" />
                      <span className="h-1 w-1 rounded-full bg-accent animate-pulse" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Status banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-muted/40 ring-1 ring-border p-5"
          >
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                <HeartHandshake className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="font-display text-base font-bold">Care connection established!</div>
                <div className="text-sm text-muted-foreground">Priya Sharma is on the way to your home</div>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-card ring-1 ring-border px-4 py-2 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> ETA: 25 min
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SERVICES CARD GRID */}
      <Section className="mt-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <Eyebrow>Six core services · 19 subcategories</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-balance max-w-2xl">
              The right healthcare professional, exactly when you need them.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-smooth shrink-0"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to="/services/$service" params={{ service: s.slug }} className="group block h-full">
                <article className="relative h-full overflow-hidden rounded-3xl bg-card border border-border/60 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-smooth flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-black/15" />
                    <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                      <s.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="relative p-7 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-bold">{s.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {s.subs.slice(0, 3).map((sub) => (
                        <li
                          key={sub.slug}
                          className="text-[11px] font-medium uppercase tracking-wider rounded-full bg-primary/5 text-primary px-2.5 py-1"
                        >
                          {sub.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6 flex items-center justify-between border-t border-border/60">
                      <div className="text-xs text-muted-foreground">
                        From <span className="font-semibold text-foreground">₹{s.priceFrom}</span> / {s.unit}
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:text-accent transition-smooth">
                        Explore <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-smooth" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* APP SHOWCASE — dark feature band */}
      <section className="mt-32 relative overflow-hidden bg-primary-deep text-primary-foreground">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute -top-20 -right-20 blob bg-accent/30 h-[30rem] w-[30rem]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-glow">
              <Sparkles className="h-3 w-3" /> The Mera Mate app
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Track your mate. Verify their arrival. <span className="text-accent">All in one tap.</span>
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed max-w-xl">
              Built like ride-hailing — but engineered for healthcare. Watch your professional approach in real time,
              exchange a one-time code at the door, pay securely after the visit, and get an instant tax invoice.
            </p>
            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {[
                { i: MapPin, t: "Live GPS pin", d: "See your mate move on the map." },
                { i: KeyRound, t: "OTP at the door", d: "Two-way code exchange on arrival." },
                { i: Smartphone, t: "Tap-to-pay", d: "Apple Pay, Google Pay or card." },
                { i: Phone, t: "In-app chat & call", d: "Numbers masked for privacy." },
              ].map((f) => (
                <div
                  key={f.t}
                  className="rounded-2xl bg-primary-foreground/5 backdrop-blur border border-primary-foreground/10 p-5"
                >
                  <f.i className="h-5 w-5 text-accent" />
                  <div className="mt-3 font-semibold">{f.t}</div>
                  <div className="text-sm text-primary-foreground/70 mt-1">{f.d}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <img
                src={appImg}
                alt="Mera Mate app showing live caregiver tracking on a smartphone"
                className="relative z-10 max-h-[640px] w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]"
                loading="lazy"
              />
              <div className="absolute inset-x-0 -bottom-6 mx-auto h-24 w-3/4 rounded-full bg-accent/30 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute top-12 -left-4 lg:-left-12 z-20 rounded-2xl glass p-4 shadow-elevated max-w-[200px]"
            >
              <div className="flex items-center gap-2 text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
                  <Clock className="h-4 w-4 text-accent" />
                </span>
                <div className="text-xs font-semibold">Arriving in 6 min</div>
              </div>
              <div className="mt-2 text-[11px] text-foreground/60">Sarah · Physio · 4.95★</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
              className="absolute bottom-24 -right-4 lg:-right-8 z-20 rounded-2xl glass p-4 shadow-elevated"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <div className="text-xs font-semibold text-foreground">Visit verified</div>
              </div>
              <div className="mt-1 text-[11px] text-foreground/60">Paid · Invoice sent</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step grid */}
      <Section className="mt-32">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered Process
          </span>
          <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            How It <span className="text-accent">Works</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            From your first request to compassionate care at home, our{" "}
            <span className="text-accent font-semibold">AI</span> streamlines the entire journey in four simple steps.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative">
          {[
            {
              i: ClipboardList,
              t: "Share Your Care Needs",
              d: "Tell us about your loved one's medical condition, care requirements, preferred schedule, and language preferences.",
            },
            {
              i: Sparkles,
              t: "AI Matches You",
              d: "Our intelligent algorithm analyzes your needs against hundreds of verified professionals to find the ideal match.",
              highlight: "AI",
            },
            {
              i: UserCheck,
              t: "Review & Choose",
              d: "Browse matched profiles with qualifications, experience, and ratings. Select the professional that feels right.",
            },
            {
              i: HeartHandshake,
              t: "Care Begins",
              d: "Your verified professional arrives at your doorstep. Ongoing support and quality checks keep care consistent.",
            },
          ].map((step, idx) => (
            <motion.div
              key={step.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative"
            >
              <div className="relative h-full rounded-2xl border border-border/70 bg-card p-7 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-smooth overflow-hidden">
                <div className="absolute top-4 right-5 font-display text-6xl font-bold text-muted-foreground/15 leading-none select-none">
                  0{idx + 1}
                </div>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <step.i className="h-5 w-5" />
                </span>
                <div className="relative mt-8 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  Step 0{idx + 1}
                </div>
                <h3 className="relative mt-2 font-display text-xl font-bold">
                  {step.highlight ? (
                    <>
                      <span className="text-accent">{step.highlight}</span>
                      {step.t.slice(step.highlight.length)}
                    </>
                  ) : (
                    step.t
                  )}
                </h3>
                <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">{step.d}</p>
              </div>
              {idx < 3 && (
                <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 h-6 w-6 text-muted-foreground/30 z-10" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-accent-foreground shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-smooth"
          >
            Get Started Today <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* CITY COVERAGE moved below WHY US */}

      {/* IMPACT STATS */}
      <Section className="mt-32">
        <div className="rounded-3xl overflow-hidden bg-primary-deep text-primary-foreground p-10 md:p-16 relative">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative grid md:grid-cols-4 gap-10 text-center">
            {[
              { v: "12,400+", l: "Care visits completed", i: Activity },
              { v: "3,000+", l: "Verified professionals", i: Users },
              { v: "98.6%", l: "Customer satisfaction", i: Heart },
              { v: "42 min", l: "Average response time", i: Clock },
            ].map((s) => (
              <div key={s.l}>
                <s.i className="h-7 w-7 mx-auto text-accent" />
                <div className="mt-3 font-display text-4xl md:text-5xl font-bold text-accent">{s.v}</div>
                <div className="mt-2 text-sm text-primary-foreground/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* TEAM / PROVIDERS */}
      <Section className="mt-32">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-3d">
            <img
              src={teamImg}
              alt="Diverse team of Mera Mate healthcare professionals in green uniforms"
              className="w-full h-auto"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl glass p-4">
              <div>
                <div className="text-xs text-foreground/60">Joined this month</div>
                <div className="font-display text-2xl font-bold text-foreground">+182 mates</div>
              </div>
              <Link
                to="/join-as-provider"
                className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-glow"
              >
                <UserPlus className="h-3.5 w-3.5" /> Join us
              </Link>
            </div>
          </div>
          <div>
            <Eyebrow>The people behind the visits</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">
              India's most rigorously vetted care community.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg">
              Every Mera Mate professional clears a 5-stage onboarding: Indian Medical & Paramedical Councils
              registration check, national police check, working-with-vulnerable-people screening, video interview, and
              a supervised first visit.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {[
                { i: Award, t: "Council verified", d: "Clinical registration checked monthly." },
                { i: ShieldCheck, t: "₹2 Cr insured", d: "Professional indemnity on every visit." },
                { i: Stethoscope, t: "Continuing education", d: "Quarterly skills refreshers required." },
                { i: HandHeart, t: "Cultural training", d: "First Nations & multicultural competency." },
              ].map((f) => (
                <div key={f.t} className="rounded-2xl bg-card border border-border/60 p-5 shadow-soft">
                  <f.i className="h-5 w-5 text-accent" />
                  <div className="mt-3 font-semibold">{f.t}</div>
                  <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* WHY US */}
      <Section className="mt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Built for India</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">
            Why families choose Mera Mate.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              t: "council-registered, every time",
              d: "All clinical professionals are verified against the Indian Health Practitioner Regulation Agency register before they join.",
            },
            {
              t: "Ayushman Bharat & senior care plans ready",
              d: "Direct cashless billing through empanelled TPAs and corporate health plans. NABH home-healthcare aligned.",
            },
            {
              t: "Transparent flat-rate pricing",
              d: "No surge pricing. No hidden fees. Public holiday loading shown upfront before you confirm.",
            },
            {
              t: "Two-way OTP verification",
              d: "A six-digit code is exchanged on arrival so both you and your mate know exactly who you're meeting.",
            },
            {
              t: "24/7 dispatch",
              d: "Emergency same-day matching across Delhi, Noida, Greater Noida and Gurgaon — every day of the year.",
            },
            {
              t: "Replacement guarantee",
              d: "If your mate can't make it, we'll find another within the hour or your visit is on us.",
            },
          ].map((f) => (
            <div
              key={f.t}
              className="rounded-2xl bg-card border border-border/60 p-7 shadow-soft hover:shadow-elevated transition-smooth"
            >
              <CheckCircle2 className="h-6 w-6 text-accent" />
              <h3 className="mt-4 font-display text-xl font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CITY COVERAGE — Delhi photo with floating city cards (responsive) */}
      <section className="mt-24 md:mt-32 relative">
        <div className="relative h-[360px] sm:h-[420px] md:h-[520px] overflow-hidden">
          <img
            src={mumbaiImg}
            alt="Delhi skyline at sunset — Mera Mate operates across Delhi NCR"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center text-primary-foreground">
            <div className="max-w-2xl">
              <Eyebrow>Coverage</Eyebrow>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                From Delhi to Gurgaon.
                <br />
                <span className="text-accent">3,000+ mates across Delhi NCR.</span>
              </h2>
            </div>
          </div>
        </div>

        <Section className="mt-10 md:mt-14 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CITIES.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: "spring", stiffness: 120 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-card/80 border border-border/60 shadow-elevated p-5 sm:p-6 transition-all duration-500 hover:shadow-3d hover:border-accent/50"
              >
                {/* Glow blob */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="pointer-events-none absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* State badge */}
                <div className="relative flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-accent">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{c.state}</span>
                  </div>
                  <span className="flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                </div>

                {/* City name */}
                <div className="relative mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                  {c.name}
                </div>

                {/* Mates count - hero number */}
                <div className="relative mt-5">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Active mates</div>
                  <div className="mt-1 font-display text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                    {c.mates}
                  </div>
                </div>

                {/* Suburbs with progress bar */}
                <div className="relative mt-4 pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Suburbs covered</span>
                    <span className="font-bold text-foreground">{c.suburbs}</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, (c.suburbs / 300) * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 + 0.3, duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-accent"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* TESTIMONIALS */}
      <Section className="mt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>What families say</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">
            Real stories from real Indians.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {[
            {
              q: "Mum had a fall on a Sunday afternoon and within 40 minutes a beautiful caregiver was at the door. The OTP made me feel safe — I knew exactly who was arriving.",
              n: "Priya M.",
              l: "Delhi, DL",
              img: elderImg,
            },
            {
              q: "Tracking my physio's arrival on the map sounds silly but it changed everything. No more sitting around wondering if they're coming.",
              n: "James W.",
              l: "Gurgaon, HR",
              img: physioImg,
            },
            {
              q: "We use Mera Mate for Dad's 24/7 dementia care. The shift handover notes and the dispatch team are next level. Worth every dollar.",
              n: "Aisha K.",
              l: "Noida, UP",
              img: attendantImg,
            },
          ].map((t) => (
            <figure
              key={t.n}
              className="rounded-3xl bg-gradient-card border border-border/60 p-7 shadow-soft hover:shadow-elevated transition-smooth"
            >
              <Quote className="h-7 w-7 text-accent/60" />
              <div className="mt-3 flex text-accent gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/90 leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-border/60">
                <img
                  src={t.img}
                  alt=""
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-accent/30"
                  loading="lazy"
                />
                <div className="text-sm">
                  <div className="font-semibold">{t.n}</div>
                  <div className="text-muted-foreground">{t.l}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <SEOContent {...HOME_SEO} />

      <CTABanner />
      <div className="h-20" />
    </>
  );
}
