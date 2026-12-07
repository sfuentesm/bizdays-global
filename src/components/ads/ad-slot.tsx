// ============================================
// AdSense manual ad unit with reserved space
// Renders nothing when no slot ID is configured.
// ============================================

"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT_ID } from "@/lib/ads";

interface AdSlotProps {
  slot?: string;
  label: string;
  /** Reserved height in px to avoid layout shift (CLS) */
  minHeight?: number;
  className?: string;
}

type AdsByGoogleWindow = Window & { adsbygoogle?: unknown[] };

export function AdSlot({ slot, label, minHeight = 280, className = "" }: AdSlotProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!slot || pushed.current) return;
    pushed.current = true;
    try {
      const w = window as AdsByGoogleWindow;
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a missing script must never break the page.
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <aside aria-label={label} className={className}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-grey-400">
        {label}
      </p>
      <div style={{ minHeight }}>
        <ins
          className="adsbygoogle"
          style={{ display: "block", minHeight }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
