import { createFileRoute, Link } from "@tanstack/react-router";
import { PackageCheck, Tag, Clock, Boxes, Truck, ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/fba-process")({
  head: () => ({
    meta: [
      { title: "Amazon FBA Prep Workflow — PrimePrep3PL" },
      {
        name: "description",
        content:
          "Our 5-step Amazon FBA prep workflow: receive, label, prep, box info, and ship — all within 24–48 hours.",
      },
      { property: "og:title", content: "Amazon FBA Prep Workflow — PrimePrep3PL" },
      {
        property: "og:description",
        content: "Receive → Label → Prep → Ship. Complete FBA workflow with same-day shipping available.",
      },
    ],
  }),
  component: FbaPage,
});

const steps = [
  {
    icon: PackageCheck,
    title: "Shipment Received",
    body: "Our team is notified the moment your shipment arrives. The store / LLC name on the label lets us match it to your account immediately.",
  },
  {
    icon: Tag,
    title: "Provide Labels",
    body: "Send your FNSKU labels in 30-up format (30 labels per page) along with prep instructions. Multi-SKU? Combine them in one PDF to save pages.",
  },
  {
    icon: Clock,
    title: "Prep Completion",
    body: "Standard prep is completed within 24–48 hours (1–2 business days). FNSKU labeling, polybagging, bubble wrap, or bundling — done to spec.",
  },
  {
    icon: Boxes,
    title: "Box Information Sent",
    body: "Once prep is complete, you receive the box-by-box dimensions and weights so you can generate Amazon shipping labels.",
  },
  {
    icon: Truck,
    title: "Shipping Labels Provided",
    body: "Send 4×6 thermal shipping labels before 5:00 PM CST and your shipment goes out the same day with our daily UPS pickup.",
  },
];

function FbaPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="FBA Process"
        title="Amazon FBA Prep Workflow"
        subtitle="A precise 5-step process — engineered for fast turnaround and zero surprises."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ol className="relative space-y-8">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative pl-20 group">
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="rounded-xl border border-border bg-card p-6 hover-lift">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Step {i + 1}
                  </div>
                  <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card p-8 text-center shadow-elegant">
            <p className="text-foreground">
              This workflow reflects our standard operations and is engineered to ensure fast,
              error-free fulfillment for every Amazon FBA shipment.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
            >
              Start Your First Shipment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
