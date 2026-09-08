"use client";

import { useState } from "react";
import { EMAIL } from "@/data/site-meta";

export function CopyEmail() {
  const [done, setDone] = useState(false);

  return (
    <button
      className="ul"
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          // Clipboard access can be refused (insecure context, permissions).
          // The address is on screen either way, so there is nothing to fix.
        }
      }}
    >
      {done ? "Copied ✓" : "Copy email"}
    </button>
  );
}
