"use client";

import { Accordion } from "../accordion";

const items = [
  { title: "Shipping", content: "Orders ship within 2 business days. Tracking is sent by email." },
  { title: "Returns", content: "Return any item within 30 days for a full refund." },
  { title: "Warranty", content: "Every product has a 2 year limited warranty." },
];

export default function VariantsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8 p-4 md:grid-cols-2">
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">separated</p>
        <Accordion variant="separated" size="sm" defaultValue={["0"]} items={items} />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">flush</p>
        <Accordion variant="flush" size="sm" indicator="plus" defaultValue={["1"]} items={items} />
      </div>
    </div>
  );
}
