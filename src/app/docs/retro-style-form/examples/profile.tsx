"use client";

import RetroForm, { type FieldConfig } from "../retro-style-form";

const fields: FieldConfig[] = [
  { name: "name", label: "Full name", required: true, section: "Basic info", autoComplete: "name" },
  { name: "birth", label: "Birth date", type: "date" },
  { name: "gender", label: "Gender", type: "select", options: [{ value: "f", label: "Female" }, { value: "m", label: "Male" }, { value: "o", label: "Other" }] },
  { name: "phone", label: "Phone", type: "tel", section: "Contact", pattern: /^\+?\d[\d\s-]{7,14}$/, patternMessage: "Enter a phone number with 8 to 15 digits.", autoComplete: "tel" },
  { name: "bio", label: "About you", type: "textarea", hint: "A few words are enough.", placeholder: "I like retro games..." },
];

export default function ProfileExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <RetroForm className="max-w-md" accent="pink" title="Profile" submitLabel="Save profile" successMessage="Profile saved." fields={fields} onSubmit={() => {}} />
    </div>
  );
}
