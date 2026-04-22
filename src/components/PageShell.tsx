import type { ReactNode } from "react";
import Chatbot from "@/components/ui/chatbot";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="pt-16">
      {children}
      <Chatbot />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, oklch(0.62 0.21 255 / 0.25), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center animate-fade-in-up">
        {eyebrow && (
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary border border-primary/30 rounded-full bg-primary/5">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
