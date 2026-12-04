"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export function ShareButton({ title, url }: { title: string; url: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline"
      onClick={async () => {
        const full = url.startsWith("http") ? url : `${window.location.origin}${url}`;
        try {
          if (navigator.share) {
            await navigator.share({ title, url: full });
            return;
          }
          await navigator.clipboard.writeText(full);
          setDone(true);
          setTimeout(() => setDone(false), 2500);
        } catch {
          /* user cancelled */
        }
      }}
    >
      <Share2 className="h-4 w-4" aria-hidden /> {done ? "Link copied" : "Share"}
    </button>
  );
}
