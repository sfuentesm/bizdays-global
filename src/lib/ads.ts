// ============================================
// BizDays Global — Google AdSense configuration
// ============================================

export const ADSENSE_CLIENT_ID = "ca-pub-6215000381628193";

export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;

/**
 * Manual ad unit IDs (AdSense → Ads → By ad unit). Leave unset until the
 * site is approved: unset slots render nothing, so no empty boxes appear.
 */
export const AD_SLOTS = {
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE,
  country: process.env.NEXT_PUBLIC_ADSENSE_SLOT_COUNTRY,
} as const;
