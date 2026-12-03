"use client";

import * as React from "react";

import { Rating } from "../rating";

const words = ["Tap a star to rate", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function RatingExample() {
  const [value, setValue] = React.useState(0);
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <p className="text-base font-semibold">Rate this product</p>
      <Rating value={value} onValueChange={setValue} size="lg" label="Product rating" />
      <p className="text-muted-foreground h-5 text-sm" aria-live="polite">
        {words[value]}
      </p>
      <div className="flex items-center gap-3 pt-2">
        <span className="text-muted-foreground text-sm">Average</span>
        <Rating readOnly defaultValue={4} size="sm" label="Average rating" />
      </div>
    </div>
  );
}
