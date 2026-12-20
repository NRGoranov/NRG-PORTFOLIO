"use client";

import { useEffect, useState } from "react";
import { pageview } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { contactChannel } from "@/lib/contact-click";
import { ANALYTICS_OBJECTION_EVENT, ANALYTICS_OBJECTION_KEY } from "@/lib/legal";

export function AudienceMeasurement() {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const read = () => localStorage.getItem(ANALYTICS_OBJECTION_KEY) !== "1";
    setAllowed(read());
    const onChange = () => setAllowed(read());
    window.addEventListener(ANALYTICS_OBJECTION_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(ANALYTICS_OBJECTION_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  // A contact click counts as a page view of /click/<channel>: no custom events (a paid feature), no personal data.
  useEffect(() => {
    if (!allowed) return;
    // Once per channel per page load, so repeated taps do not pile up in the page-view total.
    const seen = new Set<string>();
    const count = (event: Event) => {
      const channel = event.target instanceof Element ? contactChannel(event.target) : null;
      if (!channel || seen.has(channel)) return;
      seen.add(channel);
      pageview({ route: "/click/[channel]", path: `/click/${channel}` });
    };
    document.addEventListener("click", count, true);
    return () => document.removeEventListener("click", count, true);
  }, [allowed]);

  if (!allowed) return null;

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
