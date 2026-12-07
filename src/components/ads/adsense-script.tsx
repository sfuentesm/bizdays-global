// ============================================
// AdSense loader — render only on content pages
// (home, about, blog, indexable country pages).
// Not used on legal pages, contact, 404 or thin pages.
//
// The same script delivers Google's certified CMP
// (Privacy & messaging) to visitors from the EEA,
// the UK and Switzerland once it is enabled in AdSense.
// ============================================

import { ADSENSE_SCRIPT_SRC } from "@/lib/ads";

export function AdSenseScript() {
  // React hoists async scripts into <head> and de-duplicates them.
  return <script async src={ADSENSE_SCRIPT_SRC} crossOrigin="anonymous" />;
}
