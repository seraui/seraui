"use client";
import { codeToHtml } from "shiki";
import type { BuiltinLanguage } from "shiki";
import { useEffect, useRef, useState } from "react";

interface CodeRendererProps {
  code: string;
  lang: BuiltinLanguage;
  onRendered?: (html: string) => void;
}

export const CodeRenderer = ({
  code,
  lang = "tsx",
  onRendered,
}: CodeRendererProps) => {
  const [html, setHtml] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const hasRenderedRef = useRef(false);
  const onRenderedRef = useRef(onRendered);
  onRenderedRef.current = onRendered;

  useEffect(() => {
    let cancelled = false;
    const trimmedCode = code.trimEnd();
    const isMultiLine = trimmedCode.includes("\n");

    const highlightCode = async () => {
      if (!hasRenderedRef.current) setIsLoading(true);
      try {
        const highlightedHtml = await codeToHtml(trimmedCode, {
          lang,
          themes: {
            light: "github-light",
            dark: "github-dark-default",
          },
          defaultColor: false,
          transformers: [
            {
              name: "remove-pre-bg",
              pre(node) {
                // Remove background from pre to let our CSS handle it
                delete node.properties.style;
                if (isMultiLine) {
                  node.properties["data-line-numbers"] = "true";
                }
              },
            },
          ],
        });
        if (!cancelled) {
          hasRenderedRef.current = true;
          setHtml(highlightedHtml);
          onRenderedRef.current?.(highlightedHtml);
        }
      } catch (error) {
        console.error("Error highlighting code:", error);
        const fallback = `<pre><code>${trimmedCode}</code></pre>`;
        if (!cancelled) {
          hasRenderedRef.current = true;
          setHtml(fallback);
          onRenderedRef.current?.(fallback);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    highlightCode();
    return () => {
      cancelled = true;
    };
  }, [code, lang]);

  if (isLoading && !html) {
    return (
      <div className="font-normal text-sm">
        <div style={{ padding: "16px", paddingRight: "20px" }}>
          <pre><code>{code}</code></pre>
        </div>
      </div>
    );
  }

  return (
    <div className="font-normal text-sm">
      <div
        style={{ padding: "16px", paddingRight: "20px" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};
