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
} from "lucide-react";
import heroImage from "@/assets/warehouse-hero.jpg";
import aboutImage from "@/assets/warehouse-about.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrimePrep3PL — Reliable Amazon FBA Prep & 3PL Fulfillment" },
      {
        name: "description",
        content:
          "Houston-based 3PL warehouse with 24–48 hour Amazon FBA prep, FBM fulfillment, FNSKU labeling, and transparent pricing.",
      },
      { property: "og:title", content: "PrimePrep3PL — Amazon FBA Prep & 3PL Fulfillment" },
      {
        property: "og:description",
        content: "Fast turnaround. Transparent pricing. Scalable fulfillment from Houston, TX.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Locations />
      <HowToStart />
      <WhyChooseUs />
      <Turnaround />
      <Reviews />
      <ContactSection />
    </>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="PrimePrep3PL warehouse with stacked pallets, forklifts, and Amazon FBA shipments"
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
          Houston, Texas · CST
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          Reliable <span className="text-gradient-primary">3PL & Amazon Prep</span>
          <br />
          Services
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Fast Turnaround. Transparent Pricing. Scalable Fulfillment.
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
            { v: "24-48h", l: "Turnaround" },
            { v: "30+", l: "Min Units / SKU" },
            { v: "5pm", l: "Daily UPS Pickup" },
            { v: "100%", l: "Transparent" },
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

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-in-up">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">About Us</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              A warehouse built for <span className="text-gradient-primary">e-commerce sellers</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              From single-SKU Amazon FBA sellers to multi-channel wholesale operations, our
              Houston warehouse handles the full prep lifecycle — receiving, FNSKU labeling,
              polybagging, bundling, palletizing, and same-day shipping.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "Amazon FBA prep & shipment plans",
                "FBM order fulfillment with carrier integration",
                "Wholesale & eCommerce 3PL storage",
                "LTL pallet building & SPD shipping",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <PackageCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: "50k+", l: "sq ft capacity" },
                { v: "5+", l: "years experience" },
                { v: "1k+", l: "happy clients" },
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
    { city: "Houston, TX", size: "50,000 sq ft", hours: "Mon–Fri · 9am–5pm CST", primary: true },
    { city: "Dallas, TX", size: "Coming soon", hours: "Expansion 2025" },
    { city: "Atlanta, GA", size: "Coming soon", hours: "Expansion 2025" },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Locations
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Strategically located warehouses
          </h2>
          <p className="mt-4 text-muted-foreground">
            Receive, prep, and ship from our central US hub with direct UPS pickup.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {locations.map((l) => (
            <div
              key={l.city}
              className={`relative rounded-xl border p-6 hover-lift bg-card ${
                l.primary ? "border-primary/40 shadow-glow" : "border-border"
              }`}
            >
              {l.primary && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/30 rounded-full px-2 py-0.5">
                  HQ
                </span>
              )}
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-primary">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{l.city}</h3>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Warehouse className="h-4 w-4 text-primary" /> {l.size}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" /> {l.hours}
                </div>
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
    { i: UserPlus, t: "Create Account", d: "Send us your LLC name, phone, and email to get set up." },
    { i: Send, t: "Send Inventory", d: "Ship to our Houston warehouse with your LLC name on the label." },
    { i: ClipboardList, t: "Provide Prep Instructions", d: "Send FNSKU labels (30-up format) and prep notes." },
    { i: PackagePlus, t: "We Prep & Ship", d: "Prep done in 24–48 hours, then we generate box info." },
    { i: LineChart, t: "Track Orders", d: "Provide shipping labels — UPS picks up daily at 5pm CST." },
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
    { i: Clock, t: "24–48 Hour Turnaround", d: "Most prep jobs ship within 1–2 business days." },
    { i: ShieldCheck, t: "Transparent Pricing", d: "No hidden fees. Every rate is published upfront." },
    { i: HeadphonesIcon, t: "Dedicated Support", d: "Direct contact with our team during business hours." },
    { i: Forklift, t: "Experienced Prep Team", d: "Trained on Amazon FBA spec and bundling standards." },
    { i: RefreshCcw, t: "Real-Time Updates", d: "Status notifications from receiving to ship-out." },
    { i: TrendingUp, t: "Scalable Storage", d: "From a single pallet to enterprise-volume operations." },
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

/* ---------- TURNAROUND ---------- */
function Turnaround() {
  const items = [
    { i: Clock, k: "24–48 Hours", v: "Standard Prep Time" },
    { i: Box, k: "Same Day", v: "Shipping Available" },
    { i: Truck, k: "5:00 PM CST", v: "Daily Carrier Pickup" },
  ];
  return (
    <section className="py-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-background p-10 lg:p-14 shadow-elegant">
          <div className="grid md:grid-cols-3 gap-8">
            {items.map((it) => (
              <div key={it.k} className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary shadow-glow shrink-0">
                  <it.i className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{it.k}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{it.v}</div>
                </div>
              </div>
            ))}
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
      t: "Switched from another 3PL and have never looked back. Prep is consistently done in under 48h and pricing is exactly what's published.",
    },
    {
      n: "Sarah K.",
      r: 5,
      t: "Communication is on point. Box info comes the moment my prep is done so I can generate labels right away.",
    },
    {
      n: "Daniyal R.",
      r: 5,
      t: "Zeeshan and the team handle our wholesale loads — palletized correctly every time. Highly recommend.",
    },
    {
      n: "Emily T.",
      r: 5,
      t: "Transparent pricing, fast turnaround, and great communication. Best 3PL we've used so far.",
    },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Google Reviews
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
            <span className="text-sm text-muted-foreground">4.9 / 5 · Based on Google reviews</span>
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
                    <div className="text-xs text-muted-foreground">Verified Google Review</div>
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
              Tell us about your products and volume. We'll get back to you within one business day.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="text-base font-semibold">+1 (832) 335-9742</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="text-base font-semibold">info@primeprep3pl.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Business Hours</div>
                  <div className="text-base font-semibold">Mon–Fri · 9:00 AM – 5:00 PM CST</div>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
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
