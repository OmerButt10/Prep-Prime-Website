import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Box,
  Truck,
  Forklift,
  PackageCheck,
  Clock,
  ShieldCheck,
  HeadphonesIcon,
  TrendingUp,
  RefreshCcw,
  Warehouse,
  MapPin,
  Star,
  UserPlus,
  Send,
  ClipboardList,
  PackagePlus,
  LineChart,
  Mail,
  Phone,
  CalendarDays,
  CheckCircle2,
  DollarSign,
  Lock,
  Calculator as CalculatorIcon,
} from "lucide-react";
import heroImage from "@/assets/warehouse-hero.jpg";
import aboutImage from "@/assets/warehouse-about.jpg";
import Chatbot from "@/components/ui/chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrepPrime — Reliable Amazon FBA Prep & 3PL Fulfillment" },
      {
        name: "description",
        content:
          "PrepPrime is a 22,000 sq ft 3PL warehouse in Stafford, TX with an EU hub in Hamburg. Amazon FBA prep, FBM fulfillment, cross-docking, and reverse logistics with 24–48 hour turnaround.",
      },
      { property: "og:title", content: "PrepPrime — Amazon FBA Prep & 3PL Fulfillment" },
      {
        property: "og:description",
        content: "Fast turnaround. Transparent pricing. Fulfillment on two continents.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Locations />
      <HowToStart />
      <WhyChooseUs />
      <Pillars />
      <Turnaround />
      <Reviews />
      <ContactSection />
      <Chatbot />
    </>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="PrepPrime warehouse with stacked pallets, forklifts, and Amazon FBA shipments"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 60%, oklch(0.62 0.21 255 / 0.4), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16 animate-fade-in-up">
        <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary border border-primary/40 rounded-full bg-primary/10 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Stafford, TX · Hamburg, DE
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          Reliable <span className="text-gradient-primary">3PL & Amazon Prep</span>
          <br />
          Services
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Fast Turnaround. Transparent Pricing. Fulfillment on two continents.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-all hover-lift"
          >
            Get Started <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background/60 backdrop-blur px-7 py-3.5 text-base font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Request Quote
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { v: "24-48h", l: "FBA Turnaround" },
            { v: "Same Day", l: "FBM (1pm cutoff)" },
            { v: "22,000", l: "sq ft warehouse" },
            { v: "$0", l: "Onboarding fees" },
          ].map((s) => (
            <div key={s.l} className="border border-border/60 rounded-lg p-4 bg-card/40 backdrop-blur">
              <div className="text-2xl sm:text-3xl font-bold text-gradient-primary">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  const stats = [
    { v: "2020", l: "Founding Year" },
    { v: "2,000+", l: "Happy Customers" },
    { v: "45+", l: "Companies Work With Us" },
    { v: "3,546+", l: "Orders Completed" },
  ];
  return (
    <section className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-gradient-primary">{s.v}</div>
            <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-in-up">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">About PrepPrime</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              You can entrust your <span className="text-gradient-primary">logistics</span> to us
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Our vision is to enhance the productivity of our clients and create a positive
              impact on their eCommerce sales. Through experience and client satisfaction
              PrepPrime has made the entire process super fast and easy.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "Amazon FBA prep & shipment plans",
                "FBM order fulfillment — same-day shipping (1pm CST cutoff)",
                "Cross-docking, reverse logistics, and private labeling",
                "2-step dropshipping and TikTok Shop fulfillment",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <PackageCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: "22k", l: "sq ft warehouse" },
                { v: "2020", l: "founded" },
                { v: "2", l: "continents served" },
              ].map((s) => (
                <div key={s.l} className="border border-border rounded-lg p-4">
                  <div className="text-2xl font-bold text-foreground">{s.v}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
            <img
              src={aboutImage}
              alt="Warehouse worker packing Amazon FBA boxes on conveyor"
              loading="lazy"
              width={1280}
              height={960}
              className="relative rounded-2xl border border-border shadow-elegant w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- LOCATIONS ---------- */
function Locations() {
  const locations = [
    {
      flag: "🇺🇸",
      city: "Houston, TX",
      country: "United States",
      tag: "Active",
      desc: "Amazon FBA prep · FBM fulfillment · Long-term storage",
      cta: "Visit Prep Prime US",
      primary: true,
    },
    {
      flag: "🇩🇪",
      city: "Hamburg",
      country: "Germany · EU",
      tag: "New",
      desc: "EU Amazon FBA prep · Cross-border shipping · VAT-compliant storage",
      cta: "Visit Prep Prime Germany",
      newBadge: true,
    },
    {
      flag: "🇺🇸",
      city: "Ohio",
      country: "United States",
      tag: "Coming Soon",
      desc: "Expanding our US footprint to serve the Midwest and East Coast",
      cta: "Stay tuned",
      soon: true,
    },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Our Locations
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Fulfillment on <span className="text-gradient-primary">two continents</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Prep, store, and ship from the US or Europe — we've got you covered. One partner.
            Every market.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {locations.map((l) => (
            <div
              key={l.city}
              className={`relative rounded-xl border p-6 hover-lift bg-card flex flex-col ${
                l.primary
                  ? "border-primary/40 shadow-glow"
                  : l.soon
                    ? "border-border opacity-90"
                    : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-4xl">{l.flag}</div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider rounded-full px-2 py-0.5 border ${
                    l.newBadge
                      ? "text-primary bg-primary/10 border-primary/30"
                      : l.soon
                        ? "text-muted-foreground bg-muted border-border"
                        : "text-primary bg-primary/10 border-primary/30"
                  }`}
                >
                  {l.tag}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{l.city}</h3>
              <div className="text-sm text-muted-foreground">{l.country}</div>
              <p className="mt-4 text-sm text-foreground/80 leading-relaxed flex-1">{l.desc}</p>
              <div className="mt-5 pt-4 border-t border-border">
                <span
                  className={`inline-flex items-center gap-1 text-sm font-semibold ${
                    l.soon ? "text-muted-foreground" : "text-primary"
                  }`}
                >
                  {l.cta} {!l.soon && <ArrowRight className="h-4 w-4" />}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- HOW TO START ---------- */
function HowToStart() {
  const steps = [
    { i: UserPlus, t: "Connect with us", d: "Reach out for a quote and we'll explain all service details." },
    { i: ClipboardList, t: "Easy Account Setup", d: "Quick registration — send your LLC name, phone, and email." },
    { i: PackagePlus, t: "Order Supplies", d: "We provide structural delivery format and transit details." },
    { i: Send, t: "Send Inventory", d: "Ship to our warehouse — we sort and update you per delivery." },
    { i: LineChart, t: "Prep & Track", d: "We prep, send box info, and ship with daily carrier pickup." },
  ];

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            How to Start
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Onboard in 5 simple steps
          </h2>
          <p className="mt-4 text-muted-foreground">
            PrepPrime, through experience and client satisfaction, has made the process super
            fast and easy.
          </p>
        </div>

        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="grid gap-8 lg:grid-cols-5 sm:grid-cols-2">
            {steps.map((s, idx) => (
              <div key={s.t} className="relative text-center group">
                <div className="relative mx-auto h-24 w-24 flex items-center justify-center rounded-full border border-border bg-card group-hover:border-primary group-hover:shadow-glow transition-all">
                  <s.i className="h-9 w-9 text-primary" />
                  <span className="absolute -top-1 -right-1 h-7 w-7 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-glow">
                    {idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY CHOOSE US ---------- */
function WhyChooseUs() {
  const benefits = [
    { i: Lock, t: "Secure & Reliable", d: "We're committed to securing the privacy of our clients and their products." },
    {
      i: Clock,
      t: "Quick Turnaround",
      d: "Prep & FBA in 24–36 business hours. Same-day FBM (1pm CST cutoff).",
    },
    {
      i: DollarSign,
      t: "Simple Pricing",
      d: "Zero onboarding fees. Free portal access. Zero container unloading. Free SPD shipment.",
    },
    { i: TrendingUp, t: "Company Vision", d: "Better customer service and affordable prices to grow your eCommerce sales." },
    { i: RefreshCcw, t: "Return Management", d: "Full reverse logistics — restock or dispose customer returns efficiently." },
    { i: CalculatorIcon, t: "Easy Cost Calculator", d: "Transparent storage pricing — calculate your monthly cost in seconds." },
  ];

  return (
    <section className="py-24 lg:py-32 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Built for serious sellers
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.t}
              className="rounded-xl border border-border bg-card p-6 hover-lift"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                <b.i className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{b.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PILLARS ---------- */
function Pillars() {
  const items = [
    "Easy Pricing",
    "No Hidden Cost",
    "Easy Cost Calculator Available",
    "Reliable & Affordable",
    "Quick Turnaround Times",
    "Offering Return Management",
    "Fast Turnaround",
  ];
  return (
    <section className="py-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10 items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Why Us?
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Three pillars: <br />
              <span className="text-gradient-primary">Strategy · Quality · Support</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Business strategy, finest quality service, and dedicated support — the foundation
              of every PrepPrime partnership.
            </p>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-3">
            {items.map((it) => (
              <div
                key={it}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 hover-lift"
              >
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm font-medium">{it}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- TURNAROUND ---------- */
function Turnaround() {
  return (
    <section className="py-20 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Turnaround Times
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Focus on your business — not logistics
          </h2>
          <p className="mt-4 text-muted-foreground">
            PrepPrime's main focus is to provide value, so you can focus on your business and
            not worry about logistics.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card p-8 shadow-elegant">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Clock className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="mt-5 text-5xl font-bold text-gradient-primary">24 – 48</div>
            <div className="mt-1 text-lg text-foreground">Hours</div>
            <div className="mt-2 text-sm text-muted-foreground">Prep & FBA</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 hover-lift">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Truck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="mt-5 text-5xl font-bold text-gradient-primary">Same Day</div>
            <div className="mt-1 text-lg text-foreground">Cutoff time 1pm CST</div>
            <div className="mt-2 text-sm text-muted-foreground">Prep & FBM</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- REVIEWS ---------- */
function Reviews() {
  const reviews = [
    {
      n: "Marcus L.",
      r: 5,
      t: "Switched from another 3PL and never looked back. FBA prep is consistently done in under 36 hours and pricing is exactly what's published.",
    },
    {
      n: "Sarah K.",
      r: 5,
      t: "Same-day FBM shipping is a game changer. Our customer satisfaction scores went up the same month we onboarded.",
    },
    {
      n: "Daniyal R.",
      r: 5,
      t: "Zeeshan and the team handle our wholesale loads — palletized correctly every time. Free SPD shipment is a huge win.",
    },
    {
      n: "Emily T.",
      r: 5,
      t: "Zero onboarding fees, free portal access, no hidden costs. Best 3PL we've used so far.",
    },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Trusted by Amazon sellers
          </h2>
          <div className="mt-5 inline-flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">4.9 / 5 · Based on client reviews</span>
          </div>
        </div>

        <div className="mt-12 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory">
          <div className="flex gap-6 min-w-max md:min-w-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r) => (
              <div
                key={r.n}
                className="snap-start w-[300px] md:w-auto rounded-xl border border-border bg-card p-6 hover-lift"
              >
                <div className="flex">
                  {Array.from({ length: r.r }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-foreground/90 leading-relaxed">"{r.t}"</p>
                <div className="mt-5 pt-4 border-t border-border flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {r.n.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{r.n}</div>
                    <div className="text-xs text-muted-foreground">Verified Client</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function ContactSection() {
  return (
    <section className="py-24 lg:py-32 border-t border-border" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Contact
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Request your quote
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tell us about your products and volume. We'll respond within one business day.
            </p>

            <div className="mt-8 space-y-5">
              <InfoRow icon={Phone} label="Phone" value="+1 346-988-1300" />
              <InfoRow icon={Mail} label="Email" value="info@prepprime.com" />
              <InfoRow
                icon={MapPin}
                label="Address"
                value="806 Summer Park Dr, Suite 250, Stafford, TX 77477"
              />
              <InfoRow
                icon={CalendarDays}
                label="Business Hours"
                value="Mon–Fri · 9:00 AM – 5:00 PM CST"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="text-base font-semibold">{value}</div>
      </div>
    </div>
  );
}

export function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thanks! We'll get back to you within one business day.");
      }}
      className="rounded-2xl border border-border bg-card p-6 lg:p-8 space-y-4 shadow-elegant"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Phone Number" name="phone" type="tel" />
        <Field label="Company Name" name="company" />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
        <textarea
          name="message"
          rows={5}
          maxLength={1000}
          required
          className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
          placeholder="Tell us about your SKU count, monthly volume, and prep needs..."
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
      >
        Request Your Quote <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={255}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
      />
    </div>
  );
}
