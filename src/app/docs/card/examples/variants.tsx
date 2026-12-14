"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";

const variants = ["default", "outline", "muted", "elevated"] as const;

export default function VariantsExample() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4 p-4 sm:grid-cols-2">
      {variants.map((v) => (
        <Card key={v} variant={v}>
          <CardHeader>
            <CardTitle className="capitalize">{v}</CardTitle>
            <CardDescription>variant=&quot;{v}&quot;</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            A short piece of content inside the card.
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
