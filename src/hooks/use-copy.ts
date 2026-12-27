'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Copies text, and reports `copied` for a moment afterwards so a button can confirm it.
 * `copy` resolves to whether the browser wrote the text.
 */
export const useCopy = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return false; // The browser blocked the clipboard, so do not claim it was copied.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
    return true;
  };

  return { copied, copy };
};
