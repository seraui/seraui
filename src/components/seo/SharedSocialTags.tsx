"use client";

import { siteTitle } from "@/lib/metadata";
import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

const tags = (
  <>
    <meta property="og:site_name" content="Sera UI" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image:type" content="image/png" />
    <meta name="twitter:site" content="@sera_ui" />
    <meta name="twitter:creator" content="@sera_ui" />
    <meta name="twitter:image:alt" content={siteTitle} />
  </>
);

/**
 * Social tags that are the same on every page, written into the static HTML. A
 * page that sets its own `openGraph` or `twitter` metadata replaces the whole
 * inherited block, so they live here. Do not also set them in `metadata`: they
 * would appear twice.
 */
export function SharedSocialTags() {
  const inserted = useRef(false);

  // Insert at the end of the head: og:image:type must follow the page's
  // og:image, and server-rendered <meta> tags would be hoisted above it.
  useServerInsertedHTML(() => {
    // Next calls this on every flush; the tags must appear once.
    if (inserted.current) return null;
    inserted.current = true;
    return tags;
  });

  // In the browser React adopts the inserted tags, so they are not duplicated
  // and they survive if a hydration error makes React rebuild the document.
  return typeof window === "undefined" ? null : tags;
}
