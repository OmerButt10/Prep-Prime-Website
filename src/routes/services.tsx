import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Tag,
  Package,
  Shield,
  Box,
  Truck,
  Forklift,
  ArrowRight,
  AlertTriangle,
  Camera,
  Clock,
  Receipt,
  Phone,
  User,
  CheckCircle2,
  ShoppingCart,
  RefreshCcw,
  Boxes,
  Building2,
  Layers,
  Sparkles,
  Music2,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing — PrepPrime" },
      {
        name: "description",
        content:
          "Amazon FBA, FBM, cross-docking, reverse logistics, private labeling, FNSKU, box handling, 2-step dropshipping, TikTok Shop fulfillment — with transparent rates.",
      },
      { property: "og:title", content: "Services & Pricing — PrepPrime" },
      {
        property: "og:description",
        content: "Full-service 3PL with transparent pricing. FNSKU $0.50, FBM $2/order, LTL pallets $30, free SPD.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: ShoppingCart,
    title: "Fulfillment by Amazon (FBA)",
    body: "We provide third-party Amazon FBA fulfillment — packaging, bundling, kitting, storing, and shipping to Amazon centers. Our 22,000 sq ft warehouse follows Amazon FBA guidelines with a 48-hour standard turnaround.",
  },
  {
    icon: Truck,
    title: "Fulfillment by Merchant (FBM)",
    body: "Also called Merchant Fulfilled Network (MFN). We handle the full FBM lifecycle as third-party distribution — pick, pack, and ship from our warehouse with same-day shipping for orders received before 1pm CST.",
  },
  {
    icon: Forklift,
    title: "Cross Docking",
    body: "Move freight from inbound to outbound shipments without long-term storage. Our cross-dock equipment — forklifts, conveyor belts, and trained team — reduces freight forwarding time and storage cost.",
  },
  {
    icon: RefreshCcw,
    title: "Reverse Logistics",
    body: "Full returns management with QR-code product examination. We restore returned products back to retailers or manufacturers, minimizing cost and creating value for your customer experience.",
  },
  {
    icon: Sparkles,
    title: "Private Labeling",
    body: "Storage and fulfillment services for private label products on Amazon and other channels. We help brands receive bulk manufacturer goods, prep, and sell under their own label efficiently.",
  },
  {
    icon: Tag,
    title: "FNSKU Labeling",
    body: "We apply Amazon's unique FNSKU barcodes to every unit so each product is correctly tracked against your seller account. FNSKU labels must be provided in 30-up format.",
  },
  {
    icon: Shield,
    title: "Box Handling & Bubble Wrapping",
    body: "Our trained team inspects every unit and wraps fragile items in bubble packs and poly bags before shipment. Quality verification is part of every prep job — no shortcuts.",
  },
  {
    icon: Layers,
    title: "2-Step Dropshipping",
    body: "Receive inventory at our fulfillment center, inspect, store, and customize packaging — then ship fast and reliably to your customers. Faster shipping, fewer returns, better brand consistency.",
  },
  {
    icon: Music2,
    title: "TikTok Shop Fulfillment",
    body: "Dedicated TikTok Shop logistics — process and ship every order with professional speed and accuracy so you can focus on viral content creation, not packing boxes.",
  },
];

const rates = [
  { i: Tag, name: "FNSKU Labeling", price: "$0.50", unit: "each", note: "Min 30 units to avoid $15 charge" },
  { i: Package, name: "Same SKU Polybag", price: "$0.60", unit: "each", note: "FNSKU not included" },
  { i: Shield, name: "Bubble Wrap Packing", price: "$0.90", unit: "each", note: "FNSKU not included" },
  { i: Box, name: "Box Packing / Bundling", price: "$1.30", unit: "each & up", note: "FNSKU not included" },
  { i: Truck, name: "FBM Order Fulfillment", price: "$2.00", unit: "per order", note: "Same-day · 1pm CST cutoff" },
  { i: Forklift, name: "LTL Pallet Making", price: "$30.00", unit: "per pallet", note: "SPD shipping is free" },
];

function ServicesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services & Pricing"
        title="Transparent rates. Full-service 3PL."
        subtitle="From FBA prep to TikTok Shop fulfillment — every service we offer, every rate we charge, listed in one place."
      />

      {/* Service catalog */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Our Services</h2>
          <p className="mt-2 text-muted-foreground">
            Everything you need to run e-commerce fulfillment under one roof.
          </p>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-2xl border border-border bg-card p-6 hover-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Rates */}
      <section className="py-16 lg:py-20 border-t border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Core Service Rates</h2>
          <p className="mt-2 text-muted-foreground">
            All published. No hidden fees. Quote stays the same from estimate to invoice.
          </p>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rates.map((r) => (
              <div key={r.name} className="rounded-2xl border border-border bg-card p-6 hover-lift">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
                    <r.i className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">
                    {r.unit}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{r.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-gradient-primary">{r.price}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{r.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Zero Onboarding Fees",
              "Free Portal Access",
              "Zero Container Unloading",
              "Free SPD Shipment (UPS)",
            ].map((f) => (
              <div
                key={f}
                className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3"
              >
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm font-semibold">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <Policy
            icon={Clock}
            title="Storage Policy"
            items={[
              "First 3 days free if prep or labeling is performed",
              "Storage / handling fees apply if no service requested",
              "No storage charge if delay is caused by our team",
              "All rates are final",
            ]}
          />
          <Policy
            icon={AlertTriangle}
            title="Minimum Unit Rule"
            items={[
              "Minimum 30 units per SKU required",
              "Below 30 units → $15 per SKU labeling charge applies",
              "No Walmart deliveries accepted",
              "No Online Arbitrage shipments under 30 units",
            ]}
          />
          <Policy
            icon={Box}
            title="Box Policy"
            items={[
              "Built to Amazon spec — max 50 lbs and ≤24 inches per side",
              "Supplier boxes used when possible",
              "Small box: $1 · Medium: $2 · Large: $3",
            ]}
          />
          <Policy
            icon={Truck}
            title="Shipping Rules"
            items={[
              "Shipping labels must be 4×6 thermal format",
              "Daily UPS pickup at 5:00 PM CST",
              "Shipping address = receiving address",
              "Use your LLC name for pickup address",
            ]}
          />
        </div>
      </section>

      {/* Additional charges + Billing */}
      <section className="py-16 border-t border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-7">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Camera className="h-5 w-5 text-primary" /> Additional Charges
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                <span className="text-muted-foreground">Box forwarding / handling</span>
                <span className="font-semibold">$5 per box</span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-muted-foreground">Ungating photos (4–5 photos)</span>
                <span className="font-semibold">$5 per product</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" /> Billing Policy
            </h3>
            <p className="mt-5 text-muted-foreground">
              Invoices are sent out on the{" "}
              <strong className="text-foreground">1st of every month</strong> for the services
              provided. No surprise mid-cycle charges.
            </p>
          </div>
        </div>
      </section>

      {/* Account setup + Hours */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card p-7 shadow-elegant">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> Account Setup
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              To create your account, send us:
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {["LLC Name", "Phone Number", "Email Address"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-border space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-semibold">+1 346-988-1300</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">Address:</span>
                <span className="font-semibold">806 Summer Park Dr, Suite 250, Stafford, TX 77477</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-7">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" /> Office Hours
            </h3>
            <div className="mt-5">
              <div className="text-3xl font-bold text-gradient-primary">Mon – Fri</div>
              <div className="mt-1 text-lg text-foreground">9:00 AM – 5:00 PM</div>
              <div className="mt-1 text-sm text-muted-foreground">Houston Standard Time (CST)</div>
            </div>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
            >
              Open Account <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Policy({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-7 hover-lift">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
