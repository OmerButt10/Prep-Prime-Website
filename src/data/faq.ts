export type FAQItem = {
  keywords: string[];
  response: string;
};

export const answers: FAQItem[] = [
  {
    keywords: ["fbm", "fulfilled by merchant", "order fulfillment"],
    response:
      "FBM is typically integrated through your storefront and Packiyo/Order Desk. We can provision Order Desk credentials, connect stores, and handle same-day shipping when labels/orders arrive.",
  },
  {
    keywords: ["fba", "fba prep", "amazon fba"],
    response:
      "FBA prep: we receive inventory, perform requested prep such as labeling or bundling, provide box counts/dimensions/weights, and you upload shipping labels. Standard turnaround: 24 hours.",
  },
  {
    keywords: ["packiyo", "warehouse software", "wms", "order desk"],
    response:
      "Packiyo onboarding: collect client name, email, platform, and store details. Shopify needs access tokens; non-Shopify platforms often use Order Desk invites. We can create accounts and share login info.",
  },
  {
    keywords: ["shopify", "connect shopify", "shopify flow", "access token"],
    response:
      "Shopify integration requires First Name, Last Name, Email, Location, Store URL, and Access Token. Share the Packiyo Shopify guide when needed.",
  },
  {
    keywords: ["etsy", "etsy upload", "etsy bulk"],
    response:
      "Etsy does not integrate directly with Packiyo. Orders are uploaded using our sample bulk upload Excel file and the upload walkthrough video. We can help upload orders if needed.",
  },
  {
    keywords: ["spd", "small parcel", "small parcel delivery"],
    response: "SPD = Small Parcel Delivery (UPS parcels) to Amazon. Use SPD for parcel-level shipments.",
  },
  {
    keywords: ["ltl", "less than truckload"],
    response: "LTL = Less Than Truckload for palletized shipments to Amazon. Use LTL for pallet deliveries.",
  },
  {
    keywords: ["pallet", "pallets"],
    response: "Rule of thumb: if received on a pallet we generally ship it out on a pallet unless instructed otherwise.",
  },
  {
    keywords: ["reuse", "reuse boxes", "reused boxes"],
    response:
      "We reuse boxes where safe to reduce costs — our protocol minimizes new boxes to save shipping cost for all clients.",
  },
  {
    keywords: ["labels", "remove labels", "fnsku", "fnsku labels"],
    response: "We do not remove previous labels; we apply new labels on top of existing ones.",
  },
  {
    keywords: ["fnsku", "box dimensions"],
    response: "Box dimensions are not required to generate FNSKU labels.",
  },
  {
    keywords: ["discount", "discounts", "rates", "pricing", "cost"],
    response: "We maintain standard rates for all clients and do not offer discounts — this keeps pricing fair and predictable.",
  },
  {
    keywords: ["ac", "cold storage", "refrigerated"],
    response: "We do not have refrigerated or temperature-controlled storage. We cannot accept perishable items that require AC.",
  },
  {
    keywords: ["boxes", "box sizes", "box cost"],
    response:
      "Common box sizes: 6x4x4 up to 12x9x4 (Kraft shipping boxes). Box cost guideline: any side <10 in = $1; 10–20 in = $2; 20–25 in = $3.",
  },
  {
    keywords: ["weekend", "weekends"],
    response: "We are closed on weekends. Weekend deliveries are processed on Monday; we cannot assume responsibility for items delivered and removed/stolen over the weekend.",
  },
  {
    keywords: ["pack", "packs", "packing"],
    response:
      "Pack charges: we start charging $0.10/SKU starting at the 4th SKU when assembling packs with different SKUs. Packs of 3 different SKUs have no extra charge.",
  },
  {
    keywords: ["packing slip", "packing slips"],
    response: "We usually include a paper packing slip/invoice when present. If you need specific packing slip handling, include that in prep instructions.",
  },
  {
    keywords: ["white label", "white-label"],
    response: "White label application: $0.30/unit. FNSKU labeling: $0.10/unit.",
  },
  {
    keywords: ["pickup", "carrier pickup", "fedex", "ups", "usps"],
    response: "FedEx pickup ~10:00 AM daily; UPS pickup ~5:00 PM CST daily. USPS scan timing may be delayed.",
  },
  {
    keywords: ["bundling", "bundle", "polybag"],
    response: "Same-SKU polybag bundling: $0.60 per bundle plus FNSKU labeling ($0.50) when required.",
  },
  {
    keywords: ["storage", "storage fees"],
    response: "FBA storage: first 3 days free. If FNSKU labels or instructions are not provided within that window items may be moved to billable storage.",
  },
  {
    keywords: ["handling", "box handling"],
    response: "Box handling includes receiving, sorting, counting units, basic inspection, measuring box dimensions and weight, and SPD when labels are provided.",
  },
  // Facility-specific entries requested by user
  {
    keywords: ["53-foot", "53 ft", "53ft", "53"],
    response: "Yes — our facility can accommodate 53-foot trailers. We have a loading dock and trailer access for standard commercial deliveries.",
  },
  {
    keywords: ["receiving hours", "receiving"],
    response: "Receiving Hours: Monday–Friday, 9:00 AM to 5:00 PM.",
  },
  {
    keywords: ["delivery appointment", "appointment", "appointments"],
    response: "No appointment required — carriers can deliver during our receiving hours. If you need appointment-only handling let us know in advance.",
  },
  {
    keywords: ["loading dock", "dock"],
    response: "Yes, we have a loading dock available for truck deliveries.",
  },
  {
    keywords: ["forklift", "pallet jack", "pallet-jack"],
    response: "Yes — forklift and pallet jacks are available at the facility to offload and move pallets.",
  },
  {
    keywords: ["liftgate", "lift gate"],
    response: "No — a liftgate is not required for deliveries to our warehouse.",
  },
];

export function findAnswer(message: string): string {
  const text = message.toLowerCase();

  const matches = answers.filter((item) =>
    item.keywords.some((keyword) => text.includes(keyword)),
  );

  if (matches.length === 0) {
    return "I'm not sure about that. Please contact support for more details.";
  }

  return matches.map((m) => m.response).join("\n\n");
}

export default answers;
