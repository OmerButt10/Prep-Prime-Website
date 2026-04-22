import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calculator, Box, DollarSign, Info, Package } from "lucide-react";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/storage-calculator")({
  head: () => ({
    meta: [
      { title: "Storage Calculator — PrepPrime" },
      {
        name: "description",
        content:
          "Estimate your monthly 3PL storage cost. Enter dimensions in inches or centimeters and get instant box and palletized box pricing.",
      },
      { property: "og:title", content: "3PL Storage Calculator — PrepPrime" },
      {
        property: "og:description",
        content: "Convert L×W×H to cubic feet and calculate monthly storage cost — inches or centimeters.",
      },
    ],
  }),
  component: CalcPage,
});

type Unit = "in" | "cm";

function CalcPage() {
  const [unit, setUnit] = useState<Unit>("in");
  const [length, setLength] = useState<string>("12");
  const [width, setWidth] = useState<string>("10");
  const [height, setHeight] = useState<string>("8");
  const [qty, setQty] = useState<string>("1");

  const result = useMemo(() => {
    const l = Number(length) || 0;
    const w = Number(width) || 0;
    const h = Number(height) || 0;
    const q = Number(qty) || 0;
    // Convert each dimension to inches if needed (1 cm = 0.393701 in)
    const factor = unit === "cm" ? 0.393701 : 1;
    const li = l * factor;
    const wi = w * factor;
    const hi = h * factor;
    const cuftPerUnit = (li * wi * hi) / 1728;
    const totalCuft = cuftPerUnit * q;
    const raw = totalCuft * 2;
    const min = (v: number) => (v > 0 && v < 0.1 ? 0.1 : v);
    const boxCost = min(raw);
    const palletCost = min(raw); // same $2/CUFT for now
    return { totalCuft, boxCost, palletCost, applied: raw > 0 && raw < 0.1 };
  }, [unit, length, width, height, qty]);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Tools"
        title="Storage Calculator"
        subtitle="Convert dimensions and quantity into a precise monthly storage cost. Rate: $2 per cubic foot, $0.10 minimum."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 lg:p-8 shadow-elegant">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
                    <Calculator className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h2 className="text-xl font-semibold">Enter your measurements</h2>
                </div>

                <div className="inline-flex rounded-lg border border-border p-1 bg-background">
                  {(["in", "cm"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                        unit === u
                          ? "bg-gradient-primary text-primary-foreground shadow-glow"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {u === "in" ? "Inches" : "Centimeters"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid sm:grid-cols-2 gap-5">
                <NumField label={`Length (${unit})`} value={length} onChange={setLength} />
                <NumField label={`Width (${unit})`} value={width} onChange={setWidth} />
                <NumField label={`Height (${unit})`} value={height} onChange={setHeight} />
                <NumField label="Quantity" value={qty} onChange={setQty} step="1" />
              </div>

              <div className="mt-7 p-4 rounded-lg border border-border bg-background/50 text-sm text-muted-foreground flex items-start gap-3">
                <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Calculation: (L × W × H) converted to cubic feet × Quantity × $2/CUFT. A
                  $0.10 minimum is applied when the calculated value is below ten cents.
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <ResultCard
                icon={Box}
                label="Storage Area"
                value={result.totalCuft.toFixed(2)}
                suffix="Cubic Feet"
              />
              <ResultCard
                icon={Package}
                label="Total Monthly Cost — Box"
                value={`$${result.boxCost.toFixed(2)}`}
                suffix="per month"
                accent
                hint={result.applied ? "$0.10 minimum applied" : undefined}
              />
              <ResultCard
                icon={DollarSign}
                label="Total Monthly Cost — Palletized Box"
                value={`$${result.palletCost.toFixed(2)}`}
                suffix="per month"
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
        accent
          ? "border-primary/40 bg-gradient-to-br from-primary/10 to-card shadow-glow"
          : "border-border bg-card"
      }`}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" /> {label}
      </div>
      <div className="mt-3 flex items-baseline gap-2 flex-wrap">
        <span className={`text-3xl font-bold ${accent ? "text-gradient-primary" : "text-foreground"}`}>
          {value}
        </span>
        {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
      </div>
      {hint && <div className="mt-2 text-xs text-primary">{hint}</div>}
    </div>
  );
}
