"use client";

import { Analytics } from "@vercel/analytics/next";

// Vercel Web Analytics: counts page views, no cookies. The workshop keeps the whole design in
// the address (?box=..., ?kind=card...), so only the page path is sent, never the query.
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
