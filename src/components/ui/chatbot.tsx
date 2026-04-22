import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Maximize2, Minimize2 } from "lucide-react";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([
    { from: "bot", text: "Hi — ask me about FBA or FBM processes. I'll help point you to the right section." },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function send() {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "user", text: t }]);
    setInput("");

    // Simple keyword-driven canned replies — easy to replace with a backend/LLM later
    setTimeout(() => {
      const s = t.toLowerCase();

      const answers: Record<string, string> = {
        fbm: "FBM is typically integrated through your storefront and Packiyo/Order Desk. We can provision Order Desk credentials, connect stores, and handle same-day shipping when labels/orders arrive.",
        fba: "FBA prep: we receive inventory, perform requested prep (labeling, polybag, bundling), provide box counts/dimensions/weights, and you upload shipping labels. Standard turnaround: 24 hours.",
        packiyo: "Packiyo onboarding: collect client name, email, platform, and store details. Shopify needs access tokens; non-Shopify platforms often use Order Desk invites. We can create accounts and share login info.",
        shopify: "Shopify flow: request First/Last Name, Email, Location, Store URL, and Access Token. Share the Packiyo Shopify guide and email Packiyo to provision the account.",
        etsy: "Etsy does not integrate with Packiyo. Use our sample bulk upload Excel file and follow the upload walkthrough video. We can help upload orders if needed.",
        spd: "SPD = Small Parcel Delivery (UPS parcels) to Amazon. Use SPD for parcel-level shipments.",
        ltl: "LTL = Less Than Truckload for palletized shipments to Amazon. Use LTL for pallet deliveries.",
        pallet: "Rule of thumb: if received on a pallet we generally ship out on a pallet unless instructed otherwise.",
        reuse: "We reuse boxes where safe to reduce costs — our protocol minimizes new boxes to save shipping cost for all clients.",
        labels: "We do not remove previous labels; we apply new labels on top of existing ones.",
        fnsku: "Box dimensions are not required to generate FNSKU labels.",
        discount: "We maintain standard rates for all clients and do not offer discounts.",
        ac: "We do not have refrigerated or temperature-controlled storage. We cannot accept perishable items that require AC.",
        boxes: "Common box sizes: 6x4x4 up to 12x9x4 (Kraft shipping boxes). See FAQ for box cost guidelines.",
        "box cost": "Box cost guideline: any side <10 in = $1; 10–20 in = $2; 20–25 in = $3.",
        weekend: "We are closed on weekends. Weekend deliveries are processed on Monday; we cannot assume responsibility for items delivered and removed/stolen over the weekend.",
        pack: "Pack charges: we start charging $0.10/SKU starting at the 4th SKU when assembling packs with different SKUs. Packs of 3 different SKUs have no extra charge.",
        "packing slip": "We usually include a paper packing slip/invoice when present. If you need specific packing slip handling, include that in prep instructions.",
        "white label": "White label application: $0.30/unit. FNSKU labeling: $0.10/unit.",
        pickup: "FedEx pickup ~10:00 AM daily; UPS pickup ~5:00 PM CST daily. USPS scan timing may be delayed.",
        bundling: "Same-SKU polybag bundling: $0.60 per bundle plus FNSKU labeling ($0.50) when required.",
        storage: "FBA storage: first 3 days free. If FNSKU labels or instructions are not provided within that window items may be moved to billable storage.",
        handling: "Box handling includes receiving, sorting, counting units, basic inspection, measuring box dimensions and weight, and SPD when labels are provided.",
      };

      let found = "";
      for (const k of Object.keys(answers)) {
        if (s.includes(k)) {
          found = answers[k];
          break;
        }
      }

      const reply = found || "Thanks — we'll get back to you with details. Meanwhile you can browse the FAQ or the FBA/FBM page for SOPs, or contact us for a walkthrough.";

      setMessages((m) => [...m, { from: "bot", text: reply }]);
    }, 400);
  }

  return (
    <div className="z-50">
      {open ? (
        // Expanded modal on small screens, floating panel on desktop
        <div
          className={`fixed inset-0 md:inset-auto md:bottom-6 md:right-6 md:w-[30rem] md:h-[56vh] rounded-2xl border border-border bg-card shadow-elegant overflow-hidden flex flex-col mx-4 my-6 ${
            expanded ? "md:w-[36rem] md:h-[66vh]" : ""
          }`}
          style={{ zIndex: 9999 }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-primary" />
              <div className="text-sm font-semibold">PrepPrime Chat</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="p-1 rounded-md text-muted-foreground hover:text-foreground"
                onClick={() => setExpanded((s) => !s)}
                aria-label={expanded ? "Shrink chat" : "Expand chat"}
              >
                {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button className="p-1 rounded-md text-muted-foreground hover:text-foreground" onClick={() => { setOpen(false); setExpanded(false); }} aria-label="Close chat">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={listRef} className="p-3 flex-1 overflow-auto space-y-3 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-xl p-2 ${m.from === "user" ? "bg-primary/10 text-foreground" : "bg-background text-muted-foreground"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 border-t border-border bg-background">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about FBA, FBM, or Packiyo..."
                className="flex-1 rounded-xl border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                onClick={send}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => { setOpen(true); setExpanded(false); }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
            aria-label="Open chat"
          >
            <MessageCircle className="h-4 w-4" /> Chat
          </button>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
