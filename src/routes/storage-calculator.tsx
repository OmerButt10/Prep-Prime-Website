import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calculator, Box, DollarSign, Info } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/storage-calculator")({
  head: () => ({
    meta: [
      { title: "Storage Calculator — PrimePrep3PL" },
      {
        name: "description",
        content:
          "Estimate monthly 3PL storage cost. Convert L×W×H inches and quantity into cubic feet at $2 per CUFT.",
      },
      { property: "og:title", content: "3PL Storage Calculator — PrimePrep3PL" },
      {
        property: "og:description",
        content: "Calculate storage cost in cubic feet. $2/CUFT with $0.10 minimum.",
      },
    ],
  }),
  component: CalcPage,
});

function CalcPage() {
  const [length, setLength] = useState<string>("12");
  const [width, setWidth] = useState<string>("10");
  const [height, setHeight] = useState<string>("8");
  const [qty, setQty] = useState<string>("30");

  const result = useMemo(() => {
    const l = Number(length) || 0;
    const w = Number(width) || 0;
    const h = Number(height) || 0;
    const q = Number(qty) || 0;
    const cuftPerUnit = (l * w * h) / 1728;
    const totalCuft = cuftPerUnit * q;
    const raw = totalCuft * 2;
    const cost = raw < 0.1 && raw > 0 ? 0.1 : raw;
    return { totalCuft, cost, applied: raw < 0.1 && raw > 0 };
  }, [length, width, height, qty]);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Tools"
        title="Storage Calculator"
        subtitle="Convert dimensions and quantity into a precise monthly storage cost. Rate: $2 per cubic foot, $0.10 minimum."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 lg:p-8 shadow-elegant">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
                  <Calculator className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold">Enter your unit dimensions</h2>
              </div>

              <div className="mt-7 grid sm:grid-cols-2 gap-5">
                <NumField label="Length (inches)" value={length} onChange={setLength} />
                <NumField label="Width (inches)" value={width} onChange={setWidth} />
                <NumField label="Height (inches)" value={height} onChange={setHeight} />
                <NumField label="Quantity" value={qty} onChange={setQty} step="1" />
              </div>

              <div className="mt-7 p-4 rounded-lg border border-border bg-background/50 text-sm text-muted-foreground flex items-start gap-3">
                <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Calculation: (L × W × H ÷ 1728) × Quantity × $2. A $0.10 minimum is applied when
                  the calculated value is below ten cents.
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <ResultCard
                icon={Box}
                label="Total Cubic Feet"
                value={result.totalCuft.toFixed(4)}
                suffix="CUFT"
              />
              <ResultCard
                icon={DollarSign}
                label="Total Storage Cost"
                value={`$${result.cost.toFixed(2)}`}
                accent
                hint={result.applied ? "Minimum $0.10 charge applied" : undefined}
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function NumField({
  label,
  value,
  onChange,
  step = "0.1",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  step?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-base text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
      />
    </div>
  );
}

function ResultCard({
  icon: Icon,
  label,
  value,
  suffix,
  accent,
  hint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  suffix?: string;
  accent?: boolean;
  hint?: string;
}) {
  return (
    <div
      className={`rounded-2xl border p-6 ${
        accent ? "border-primary/40 bg-gradient-to-br from-primary/10 to-card shadow-glow" : "border-border bg-card"
      }`}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" /> {label}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className={`text-4xl font-bold ${accent ? "text-gradient-primary" : "text-foreground"}`}>
          {value}
        </span>
        {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
      </div>
      {hint && <div className="mt-2 text-xs text-primary">{hint}</div>}
    </div>
  );
}
