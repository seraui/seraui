"use client";

import { Button } from "@/components/ui/button";
import { OrbitCarousel, type OrbitCarouselItem } from "../orbit-carousel";

const plans: OrbitCarouselItem[] = [
  { title: "Free", subtitle: "$0 / month", description: "For side projects." },
  { title: "Pro", subtitle: "$12 / month", description: "For growing teams." },
  { title: "Team", subtitle: "$39 / month", description: "For larger orgs." },
  { title: "Scale", subtitle: "$99 / month", description: "For heavy usage." },
];

export default function CustomCardExample() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitCarousel
        className="max-w-[400px]"
        items={plans}
        label="Pricing plans"
        renderCard={({ item, next }) => (
          <div className="bg-card text-card-foreground border-border rounded-xl border p-4 text-center shadow-lg">
            <p className="text-lg font-semibold">{item.title}</p>
            <p className="text-primary text-sm font-medium">{item.subtitle}</p>
            <p className="text-muted-foreground mt-1 text-xs">{item.description}</p>
            <Button size="sm" className="mt-3" onClick={next}>
              Next plan
            </Button>
          </div>
        )}
      />
    </div>
  );
}
