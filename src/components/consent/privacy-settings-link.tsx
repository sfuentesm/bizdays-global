// ============================================
// "Privacy settings" link — reopens Google's CMP
// (AdSense Privacy & messaging) so visitors can
// review or withdraw consent at any time.
// ============================================

"use client";

import Link from "next/link";

type GoogleFcWindow = Window & {
  googlefc?: {
    callbackQueue?: Array<() => void>;
    showRevocationMessage?: () => void;
  };
};

interface PrivacySettingsLinkProps {
  label: string;
  /** Fallback when the consent platform is not loaded on this page */
  fallbackHref: string;
  className?: string;
}

export function PrivacySettingsLink({ label, fallbackHref, className }: PrivacySettingsLinkProps) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const googlefc = (window as GoogleFcWindow).googlefc;
    if (!googlefc?.callbackQueue) return; // follow the fallback link
    event.preventDefault();
    googlefc.callbackQueue.push(() => googlefc.showRevocationMessage?.());
  }

  return (
    <Link href={fallbackHref} onClick={handleClick} className={className}>
      {label}
    </Link>
  );
}
