"use client";

import { useEffect, useState } from "react";
import { pageview } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CONTACT_SENT_EVENT, arrivalKind, contactChannel } from "@/lib/contact-click";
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

  // A contact click counts as a page view of /click/<channel>/<arrival>, an enquiry the server accepted as
  // /enquiry/form/<arrival>: no custom events (a paid feature), no personal data. <arrival> is the kind of site
  // the visit came from, read from the referrer.
  useEffect(() => {
    if (!allowed) return;
    // Once per channel per page load, so repeated taps do not pile up in the page-view total.
    const seen = new Set<string>();
    const record = (kind: "click" | "enquiry", channel: string) => {
      if (seen.has(`${kind}/${channel}`)) return;
      seen.add(`${kind}/${channel}`);
      const arrival = arrivalKind(document.referrer, window.location.hostname);
      pageview({ route: `/${kind}/[channel]/[arrival]`, path: `/${kind}/${channel}/${arrival}` });
    };
    const click = (event: Event) => {
      const channel = event.target instanceof Element ? contactChannel(event.target) : null;
      if (channel) record("click", channel);
    };
    const sent = () => record("enquiry", "form");
    document.addEventListener("click", click, true);
    window.addEventListener(CONTACT_SENT_EVENT, sent);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener(CONTACT_SENT_EVENT, sent);
    };
  }, [allowed]);

  if (!allowed) return null;

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
