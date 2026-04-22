import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ContactForm } from "./index";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PrepPrime" },
      {
        name: "description",
        content:
          "Contact PrepPrime — Stafford, TX 3PL warehouse for Amazon FBA, FBM, cross-docking, and reverse logistics. Call +1 346-988-1300.",
      },
      { property: "og:title", content: "Contact PrepPrime" },
      {
        property: "og:description",
        content: "Get in touch — Stafford, TX warehouse. Mon–Fri 9am–5pm CST.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk fulfillment"
        subtitle="Send a message or call us — we'll respond within one business day."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-5">
              <ContactCard icon={Phone} label="Phone" lines={["+1 346-988-1300"]} />
              <ContactCard icon={Mail} label="Email" lines={["info@prepprime.com"]} />
              <ContactCard
                icon={MapPin}
                label="Warehouse"
                lines={[
                  "806 Summer Park Dr, Suite 250",
                  "Stafford, TX 77477",
                  "United States",
                ]}
              />
              <ContactCard
                icon={Clock}
                label="Business Hours"
                lines={["Monday – Friday", "9:00 AM – 5:00 PM CST"]}
              />

              <div className="rounded-2xl overflow-hidden border border-border h-64">
                <iframe
                  title="PrepPrime warehouse — 806 Summer Park Dr, Stafford, TX"
                  src="https://www.google.com/maps?q=806+Summer+Park+Dr+Suite+250,Stafford,TX+77477&output=embed"
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function ContactCard({
  icon: Icon,
  label,
  lines,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  lines: string[];
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex items-start gap-4 hover-lift">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-primary shadow-glow shrink-0">
        <Icon className="h-5 w-5 text-primary-foreground" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        {lines.map((l, i) => (
          <div
            key={i}
            className={i === 0 ? "mt-1 font-semibold text-foreground" : "text-sm text-muted-foreground"}
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}
