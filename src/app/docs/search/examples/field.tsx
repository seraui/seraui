"use client";

import * as React from "react";
import { SearchInput } from "../search";

export default function SearchField() {
  const [value, setValue] = React.useState("ab");
  const tooShort = value.length > 0 && value.length < 3;

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="search-orders" className="text-sm font-medium text-title">
          Search orders
        </label>
        <SearchInput
          id="search-orders"
          value={value}
          onValueChange={setValue}
          placeholder="Order number or email"
          aria-invalid={tooShort}
          aria-describedby="search-orders-help"
        />
        <p id="search-orders-help" className={tooShort ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
          {tooShort ? "Type at least 3 characters." : "Search by order number or customer email."}
        </p>
      </div>
      <SearchInput aria-label="Disabled search" placeholder="Disabled" disabled />
    </div>
  );
}
