import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MessageSquare,
  FileSignature,
  Truck,
  ClipboardList,
  Boxes,
  Package,
  Tag,
  Send,
  Receipt,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/how-we-work")({
  head: () => ({
    meta: [
      { title: "How We Work — PrepPrime" },
      {
        name: "description",
        content:
          "PrepPrime's end-to-end fulfillment workflow: quote, registration, delivery, prep, box info, shipping labels, and monthly invoicing.",
      },
      { property: "og:title", content: "How We Work — PrepPrime" },
      {
        property: "og:description",
        content: "Step-by-step: from quote to dispatch — how we handle your inventory, prep, and ship.",
      },
    ],
  }),
  component: HowWeWorkPage,
});

const steps = [
  {
    icon: MessageSquare,
    title: "Quote & Service Details",
    body: "Reach out for your logistics and fulfillment needs. We provide a quotation explaining all service details so you can evaluate the rates upfront.",
  },
  {
    icon: FileSignature,
    title: "Registration",
    body: "Once the rates work, you complete the registration process. Send us your LLC name, phone number, and email — we get you set up quickly.",
  },
  {
    icon: ClipboardList,
    title: "Delivery Format",
    body: "After registration we provide the structural format for delivery, including transit facility details and product description requirements.",
  },
  {
    icon: Truck,
    title: "Inventory Arrives",
    body: "You ship inventory to our warehouse. We sort it, log every unit, and update you per delivery so you always know what we received.",
  },
  {
    icon: Tag,
    title: "Storage or Prep Instructions",
    body: "You provide instructions for your inventory — whether storage, FNSKU labeling, polybagging, bubble wrap, bundling, or palletizing.",
  },
  {
    icon: Boxes,
    title: "We Store or Prep",
    body: "Our team executes — storing per your plan or prepping per Amazon spec. Standard prep turnaround is 24–48 business hours.",
  },
  {
    icon: Package,
    title: "Box Info Delivered",
    body: "If prep is needed, we send box packaging information — number of units, dimensions, and weight per box — so you can generate Amazon shipping labels.",
  },
  {
    icon: Send,
    title: "Pack & Dispatch",
    body: "You provide shipping labels, we pack the boxes and dispatch products via daily UPS pickup at 5:00 PM CST.",
  },
  {
    icon: Receipt,
    title: "Monthly Invoicing",
    body: "Invoices are sent out on the 1st of every month for all services provided. No surprise mid-cycle charges.",
  },
];

function HowWeWorkPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="How We Work"
        title="From quote to dispatch — every step explained"
        subtitle="When you choose PrepPrime for storage or prep, we take all the needful steps to grow your eCommerce business."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ol className="relative space-y-6">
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
            <h3 className="text-xl font-semibold">Ready to get started?</h3>
            <p className="mt-2 text-muted-foreground">
              We'll have you onboarded and shipping within days.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
            >
              Request Your Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
