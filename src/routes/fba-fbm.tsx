import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import Chatbot from "@/components/ui/chatbot";
import { Truck, Box, Package, Clock, FileText, Settings, Server, UploadCloud } from "lucide-react";
import amazonIcon from "@/assets/icons/amazon.svg";
import shopifyIcon from "@/assets/icons/shopify.svg";
import etsyIcon from "@/assets/icons/etsy.svg";
import tiktokIcon from "@/assets/icons/tiktok.svg";
import walmartIcon from "@/assets/icons/walmart.svg";

export const Route = createFileRoute("/fba-fbm")({
  head: () => ({
    meta: [
      { title: "FBA & FBM — PrepPrime" },
      {
        name: "description",
        content: "Learn the differences between Amazon FBA and FBM and our standard prep workflow for FBA clients.",
      },
    ],
  }),
  component: FbaFbmPage,
});

function FbaFbmPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services"
        title="Amazon FBA & FBM — How it works"
        subtitle="Overview of our FBA prep standard procedure and FBM fulfillment (Packiyo integration notes)."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* FBA Timeline */}
          <div className="rounded-2xl border border-border bg-card p-8">
            <h2 className="text-2xl font-semibold">FBA — Prep Standard Procedure</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">Fast, reliable FBA prep — clear steps so you always know what to expect.</p>

            <ol className="relative mt-8 space-y-8">
              <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
              {[
                {
                  icon: Truck,
                  title: "1. Shipment Received",
                  body: "We log and inspect incoming shipments. We notify you when your shipment arrives (if the store name appears on the label).",
                },
                {
                  icon: FileText,
                  title: "2. Provide Labels & Instructions",
                  body: "After arrival notice, supply labels and prep instructions (polybag, bundle, FNSKU labeling, etc.).",
                },
                {
                  icon: Package,
                  title: "3. Prep & Boxing",
                  body: "Our team completes the requested prep work. Standard turnaround: 24 hours (1 business day) for typical prep orders.",
                },
                {
                  icon: Box,
                  title: "4. Box Information",
                  body: "We provide box counts, dimensions, and weights so you can generate carrier or Amazon shipping labels.",
                },
                {
                  icon: Clock,
                  title: "5. Shipping",
                  body: "Provide shipping labels before 5:00 PM CST for same-day dispatch. We notify you once shipment is on its way.",
                },
              ].map((s, i) => (
                <li key={s.title} className="relative pl-20 group">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
                    <s.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="rounded-xl border border-border bg-card p-6 hover-lift">
                    <div className="text-xs font-semibold uppercase tracking-wider text-primary">{s.title.split(".")[0]}</div>
                    <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* FBM / Packiyo SOP card */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="text-2xl font-semibold">FBM — Packiyo Client Onboarding & Integration (SOP)</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">Standard onboarding and integration workflow when connecting a client to Packiyo (or Order Desk).</p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Settings className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Step 1 — Collect Client Info</div>
                    <div className="text-sm text-muted-foreground mt-1">First & last name, email, selling platform. Add to the Packiyo Onboarding sheet.</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Server className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Step 2 — Platform Integration</div>
                    <div className="text-sm text-muted-foreground mt-1">Platform-specific flow: Shopify (custom app + access token) or Order Desk invites for Amazon/eBay/TikTok.</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Step 3 — Etsy / Manual Uploads</div>
                    <div className="text-sm text-muted-foreground mt-1">Etsy requires manual bulk uploads. Share the sample Excel and the upload walkthrough video.</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Step 4 — Create Packiyo Account</div>
                    <div className="text-sm text-muted-foreground mt-1">Create client account, set temporary password (Packiyo123), update onboarding list, then email credentials.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FBM details & links */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <div className="flex items-center gap-3">
                {[shopifyIcon, amazonIcon, walmartIcon, etsyIcon, tiktokIcon].map((src, i) => (
                  <img key={i} src={src} alt="platform" className="h-8 w-8 rounded-md border border-border bg-white p-1" />
                ))}
              </div>
              
              <h3 className="text-lg font-semibold">Shopify Integration</h3>
              <p className="mt-2 text-sm text-muted-foreground">Request: First/Last name, Email, Location, Store URL, Access Token. Share Packiyo Shopify guide when needed.</p>

              <h3 className="mt-4 text-lg font-semibold">Non-Shopify Platforms</h3>
              <p className="mt-2 text-sm text-muted-foreground">For Amazon, eBay, TikTok: create Order Desk credentials and ask client to connect their store when invited.</p>

              <h3 className="mt-4 text-lg font-semibold">Etsy (Manual)</h3>
              <p className="mt-2 text-sm text-muted-foreground">Provide sample bulk upload and upload instructions. Reference: <a className="text-primary underline" href="https://vimeo.com/1046918520/56a9ce90ee?ts=0&share=copy" target="_blank" rel="noreferrer">order upload video</a>.</p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-card p-8 text-center shadow-elegant">
            <h3 className="text-xl font-semibold">Need a live walkthrough?</h3>
            <p className="mt-2 text-muted-foreground">Schedule a demo or request more details — we'll guide you through onboarding.</p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 transition-opacity"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

  {/* Chatbot is mounted globally via PageShell */}
    </PageShell>
  );
}

export default FbaFbmPage;
