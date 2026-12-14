"use client";

import * as React from "react";
import { Badge } from "../badge";

const initialTags = ["React", "Tailwind CSS", "TypeScript", "Next.js"];

export default function BadgeRemovable() {
  const [tags, setTags] = React.useState(initialTags);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            size="md"
            onRemove={() => setTags((current) => current.filter((t) => t !== tag))}
            removeLabel={`Remove ${tag}`}
          >
            {tag}
          </Badge>
        ))}
      </div>
      {tags.length < initialTags.length && (
        <button
          type="button"
          onClick={() => setTags(initialTags)}
          className="cursor-pointer text-sm text-primary underline-offset-4 hover:underline"
        >
          Reset tags
        </button>
      )}
    </div>
  );
}
