import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShoppingCart,
  Store,
  Package,
  RefreshCcw,
  Boxes,
  Truck,
  Activity,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/fbm")({
  head: () => ({
    meta: [
      { title: "FBM Fulfillment Services — PrimePrep3PL" },
      {
        name: "description",
        content:
          "Multi-channel FBM fulfillment for Amazon, Shopify, Walmart, eBay, and Etsy. Powered by Packiyo WMS.",
      },
      { property: "og:title", content: "FBM Fulfillment Services — PrimePrep3PL" },
      {
        property: "og:description",
        content: "Multi-channel order fulfillment with Packiyo WMS — order syncing, inventory tracking, shipping automation.",
      },
    ],
  }),
  component: FbmPage,
});

const platforms = [
  { name: "Amazon", icon: ShoppingCart },
  { name: "Shopify", icon: Store },
  { name: "Walmart", icon: ShoppingCart },
  { name: "eBay", icon: Store },
  { name: "Etsy", icon: Store },
];

const features = [
  { icon: RefreshCcw, t: "Order Syncing", d: "Real-time order import across every connected channel." },
  { icon: Boxes, t: "Inventory Tracking", d: "Live SKU-level visibility — never oversell." },
  { icon: Truck, t: "Shipping Automation", d: "Carrier rate-shopping and label generation." },
  { icon: Activity, t: "Real-Time Updates", d: "Status from picked → packed → shipped, instantly." },
];

function FbmPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="FBM"
        title="FBM Fulfillment Services"
        subtitle="Multi-channel order fulfillment for Amazon FBM and your direct e-commerce stores."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Connect every sales channel
            </h2>
            <p className="mt-3 text-muted-foreground">
              We pick, pack, and ship orders directly from our warehouse on your behalf —
              with one consolidated inventory.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-4">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-border bg-card p-6 text-center hover-lift"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                  <p.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-3 text-sm font-semibold">{p.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-t border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Software
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
                Powered by <span className="text-gradient-primary">Packiyo WMS</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our warehouse runs on Packiyo — a modern warehouse management system that
                synchronizes orders, tracks inventory, and automates shipping across every
                channel you sell on.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-md bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
              >
                Request FBM Setup <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.t} className="rounded-xl border border-border bg-card p-5 hover-lift">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
                    <f.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card p-8 lg:p-10 shadow-elegant">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow shrink-0">
                <Package className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Flat-rate FBM order fulfillment</h3>
                <p className="mt-2 text-muted-foreground">
                  $2 per order — pick, pack, and ship. Daily UPS pickup at 5pm CST.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
