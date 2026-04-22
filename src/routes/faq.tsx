import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, ChevronDown } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — PrimePrep3PL" },
      {
        name: "description",
        content:
          "Frequently asked questions about Amazon FBA prep, FBM fulfillment, label formats, storage fees, and inventory shipping.",
      },
      { property: "og:title", content: "Frequently Asked Questions — PrimePrep3PL" },
      { property: "og:description", content: "Answers about FBA prep timing, labels, storage, and integrations." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "How long does prep take?",
    a: "Standard prep is completed within 24–48 hours (1–2 business days) from the time we receive your shipment, FNSKU labels, and prep instructions.",
  },
  {
    q: "What label format is required?",
    a: "FNSKU labels must be in 30-up format (30 labels per page). If you have multiple SKUs, please combine them into one PDF to save time and pages.",
  },
  {
    q: "Do you support Amazon FBA?",
    a: "Yes — Amazon FBA prep is our core service. We handle FNSKU labeling, polybagging, bubble-wrap, bundling, box packing, and shipment plan execution.",
  },
  {
    q: "Do you offer FBM services?",
    a: "Yes. FBM order fulfillment is $2 per order. We pick, pack, and ship using Packiyo WMS with daily UPS pickup at 5pm CST.",
  },
  {
    q: "What happens if labels are missing?",
    a: "We notify you when a shipment arrives. Prep starts as soon as you provide FNSKU labels and instructions. Storage fees may apply if labels are delayed beyond the free 3-day window.",
  },
  {
    q: "What are storage fees?",
    a: "$2 per cubic foot per month, with a $0.10 minimum. The first 3 days are free if prep or labeling is performed. Use the Storage Calculator for an exact estimate.",
  },
  {
    q: "Do you provide pallet services?",
    a: "Yes — LTL pallet building is $30 per pallet. Pallets are built to Amazon spec (max 50 lbs per box, ≤24 inches per side). SPD shipping is free.",
  },
  {
    q: "How do I send inventory?",
    a: "Ship to our Houston warehouse using your LLC name on the label so we can match it to your account. Receiving address is the same as the shipping address.",
  },
  {
    q: "Receiving & dock details",
    a: "Our facility is a commercial warehouse with access for 53-foot trailers.\n\nReceiving Hours: Monday–Friday, 9:00 AM to 5:00 PM.\n\nDelivery Appointment: No appointment required — carriers can deliver during receiving hours.\n\nLoading Dock: Yes, we have a loading dock.\n\nForklift / Pallet Jack: Yes — both forklift and pallet jacks are available.\n\nLiftgate Required: No — a liftgate is not required.",
  },
  {
    q: "What integrations do you support?",
    a: "Through Packiyo WMS we integrate with Amazon (FBA & FBM), Shopify, Walmart, eBay, and Etsy for order syncing, inventory tracking, and shipping automation.",
  },
  {
    q: "When are invoices sent?",
    a: "Invoices are generated once per month, in the first week of the following month. No surprise mid-cycle charges.",
  },
  {
    q: "What is SPD vs LTL?",
    a: "SPD (Small Parcel Delivery) = shipments sent to Amazon using UPS parcels. LTL (Less Than Truckload) = pallet shipments delivered to Amazon via carrier pallet pickup.",
  },
  {
    q: "Pallet outgoing rules",
    a: "Rule of thumb: if inventory is received on a pallet, we typically ship it out on a pallet unless instructed otherwise.",
  },
  {
    q: "Do you reuse boxes?",
    a: "Our protocol is to minimize new boxes and reuse existing boxes when safe and appropriate to reduce shipping costs for all clients.",
  },
  {
    q: "Can you remove previous labels?",
    a: "We do not remove previous labels. We always apply new labels on top of existing ones to preserve chain-of-custody and reduce handling time.",
  },
  {
    q: "Are box dimensions required for FNSKU generation?",
    a: "No — box dimensions are not required to generate FNSKU labels.",
  },
  {
    q: "Do you offer discounts?",
    a: "We maintain standard rates for all clients and do not offer discounts — this keeps pricing fair and predictable.",
  },
  {
    q: "How should I tag the team for communications?",
    a: "For emergencies tag @Zee Prep Prime. For general queries or orders tag @Prep Prime and @Prep Prime 5 so the right team members are notified.",
  },
  {
    q: "Do you have AC or cold storage?",
    a: "We do not offer refrigerated or temperature-controlled storage. We cannot accept perishable items that require AC or refrigeration.",
  },
  {
    q: "What box sizes and costs do you use?",
    a: "We commonly use Kraft shipping boxes (not paper) in sizes from 6x4x4 up to 12x9x4. Pricing examples: see box cost estimate.",
  },
  {
    q: "Box cost estimate",
    a: "Box pricing guideline: any side < 10 inches = $1; 10–20 inches = $2; 20–25 inches = $3. (Used as a cost estimate for certain services.)",
  },
  {
    q: "Weekend receiving policy",
    a: "We are closed on weekends. Shipments delivered over the weekend are processed on Monday. We can't assume responsibility for items delivered and stolen over the weekend.",
  },
  {
    q: "Packing multiple different SKUs into a pack (e.g., pack of 6)",
    a: "We charge per extra SKU starting at the 4th SKU: $0.10/SKU. Example: making a pack of 4 with different SKUs charges $0.10/unit for the 4th SKU. Pack of 6 (different SKUs) will incur additional per-SKU charges. Packs of 3 (all different SKUs) are not charged extra.",
  },
  {
    q: "Do you include packing slips?",
    a: "Our team typically includes a paper packing slip or invoice when one is present in the shipment. If you require special packing slip handling, tell us during prep instructions.",
  },
  {
    q: "What are white label and FNSKU charges?",
    a: "White label application: $0.30/unit. FNSKU labeling: $0.10/unit. White label covers and UPC masking cost $0.10/unit when applied.",
  },
  {
    q: "When do carriers pick up boxes?",
    a: "FedEx daily pickup at ~10:00 AM. UPS daily pickup at ~5:00 PM CST. USPS is dropped off and may not scan daily; tracking updates can be delayed.",
  },
  {
    q: "Same-SKU bundling and labeling fees",
    a: "Same-SKU polybag bundling: $0.60 per bundle + FNSKU labeling ($0.50) when required. Applies regardless of pack size as long as the SKU is identical.",
  },
  {
    q: "FBA storage free days",
    a: "We allow 3 days free storage for FBA shipments. If FNSKU labels or instructions are not provided within that window, items may be moved into billable storage.",
  },
  {
    q: "What does box handling include?",
    a: "Box handling includes: receiving, sorting, counting each unit, general inspection, measuring box dimensions and weight, and SPD when you provide shipping labels.",
  },
];

function FaqPage() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <PageShell>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Answers about prep timing, labels, storage, integrations, and billing."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-xl border border-border bg-card pl-12 pr-4 py-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>

          <div className="mt-8 space-y-3">
            {filtered.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-xl border bg-card transition-all ${
                    isOpen ? "border-primary/40 shadow-glow" : "border-border"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-foreground">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-primary shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-fade-in">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No questions matched "{query}".
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
