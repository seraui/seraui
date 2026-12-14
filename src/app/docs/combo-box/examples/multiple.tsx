"use client";

import * as React from "react";
import { ComboBox } from "../combo-box";

const skills = ["React", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL", "PostgreSQL", "Docker", "Figma"];

export default function ComboBoxMultiple() {
  const [value, setValue] = React.useState<string[]>(["React", "TypeScript"]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="skills" className="text-sm font-medium text-title">Skills</label>
      <ComboBox id="skills" multiple options={skills} value={value} onValueChange={setValue} placeholder="Add skills..." />
      <p className="text-sm text-muted-foreground">{value.length} selected</p>
    </div>
  );
}
