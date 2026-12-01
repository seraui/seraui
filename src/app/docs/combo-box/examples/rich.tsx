"use client";

import { ComboBox, type ComboBoxOption } from "../combo-box";

const Flag = ({ code }: { code: string }) => (
  <span aria-hidden className="flex h-4 w-5 items-center justify-center rounded-sm bg-muted text-[9px] font-semibold text-muted-foreground">
    {code}
  </span>
);

const countries: ComboBoxOption[] = [
  { value: "bd", label: "Bangladesh", description: "Dhaka", group: "Asia", icon: <Flag code="BD" /> },
  { value: "in", label: "India", description: "New Delhi", group: "Asia", icon: <Flag code="IN" /> },
  { value: "jp", label: "Japan", description: "Tokyo", group: "Asia", icon: <Flag code="JP" /> },
  { value: "de", label: "Germany", description: "Berlin", group: "Europe", icon: <Flag code="DE" /> },
  { value: "fr", label: "France", description: "Paris", group: "Europe", icon: <Flag code="FR" /> },
  { value: "uk", label: "United Kingdom", description: "Not available yet", group: "Europe", icon: <Flag code="UK" />, disabled: true },
  { value: "us", label: "United States", description: "Washington, D.C.", group: "Americas", icon: <Flag code="US" /> },
  { value: "br", label: "Brazil", description: "Brasília", group: "Americas", icon: <Flag code="BR" /> },
];

export default function ComboBoxRich() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="country" className="text-sm font-medium text-title">Country</label>
      <ComboBox id="country" options={countries} defaultValue="bd" placeholder="Search countries..." />
    </div>
  );
}
