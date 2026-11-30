"use client";

// Cookie-based tracking: Google Analytics (visits), Meta Pixel and LinkedIn Insight Tag (retargeting).
// Each loads only when its ID is set (GA_MEASUREMENT_ID, META_PIXEL_ID, LINKEDIN_PARTNER_ID) and only
// after the visitor says yes in the banner. Client-side page changes: Google Analytics counts them
// itself (enhanced measurement, "page changes based on browser history events", on by default);
// the Meta Pixel doesn't, so each one is sent as a PageView here.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type Choice, OPEN_EVENT, clearTrackingCookies, readChoice, saveChoice } from "@/lib/consent";
import s from "./Tracking.module.css";

type Props = { gaId: string; metaPixelId: string; linkedinPartnerId: string };

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: Fbq; loaded: boolean; version: string };
type Lintrk = ((a: string, b?: unknown) => void) & { q: unknown[] };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
    lintrk?: Lintrk;
    _linkedin_partner_id?: string;
    _linkedin_data_partner_ids?: string[];
  }
}

function addScript(src: string) {
  const el = document.createElement("script");
  el.async = true;
  el.src = src;
  document.head.appendChild(el);
}

function loadGoogle(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function () {
    // gtag expects the arguments object itself, as in Google's snippet.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${id}`);
}

function loadMeta(id: string) {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = window._fbq = fbq;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", id);
  fbq("track", "PageView");
}

function loadLinkedIn(id: string) {
  if (window.lintrk) return;
  window._linkedin_partner_id = id;
  window._linkedin_data_partner_ids = [...(window._linkedin_data_partner_ids ?? []), id];
  const lintrk = function (a: string, b?: unknown) {
    lintrk.q.push([a, b]);
  } as Lintrk;
  lintrk.q = [];
  window.lintrk = lintrk;
  addScript("https://snap.licdn.com/li.lms-analytics/insight.min.js");
}

/** "A", "A and B", "A, B and C" */
const list = (xs: string[]) => (xs.length < 3 ? xs.join(" and ") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

export default function Tracking({ gaId, metaPixelId, linkedinPartnerId }: Props) {
  const ads = !!(metaPixelId || linkedinPartnerId);
  const enabled = !!gaId || ads;
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const lastPath = useRef<string | null>(null);

  // Read the stored choice after mount, so the server and first client render match.
  useEffect(() => {
    if (!enabled) return;
    const c = readChoice();
    setChoice(c);
    setOpen(c === null);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, [enabled]);

  useEffect(() => {
    if (choice !== "granted") return;
    if (gaId) loadGoogle(gaId);
    if (metaPixelId) loadMeta(metaPixelId);
    if (linkedinPartnerId) loadLinkedIn(linkedinPartnerId);
  }, [choice, gaId, metaPixelId, linkedinPartnerId]);

  // loadMeta sends the first PageView; after that, one per page change.
  useEffect(() => {
    if (choice !== "granted") return;
    if (lastPath.current !== null && lastPath.current !== path) window.fbq?.("track", "PageView");
    lastPath.current = path;
  }, [path, choice]);

  // The fixed booking bar on phones steps aside while the banner is up.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-consent-open", open);
  }, [open]);

  if (!enabled || !open) return null;

  const decide = (c: Choice) => {
    saveChoice(c);
    setOpen(false);
    if (c === "denied" && choice === "granted") {
      // Tags already running on this page can't be unloaded. Switch them off first, so they don't
      // write their cookies again as the page closes, then clear the cookies and reload without them.
      if (gaId) (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = true;
      window.fbq?.("consent", "revoke");
      clearTrackingCookies();
      location.reload();
      return;
    }
    setChoice(c);
  };

  // Name only the services that are actually set up, and only the purposes they serve.
  const who = list([gaId && "Google", metaPixelId && "Meta", linkedinPartnerId && "LinkedIn"].filter(Boolean) as string[]);
  const why = list([gaId && "count your visit", ads && "show you our ads later"].filter(Boolean) as string[]);

  return (
    <section className={s.banner} role="region" aria-labelledby="consent-h">
      <p className={`t-body ${s.q}`} id="consent-h">Can {who} use cookies to {why}?</p>
      <p className={`t-small ${s.text}`}>
        Saying no changes nothing else on the site. <Link href="/privacy#cookies">How we use cookies</Link>
      </p>
      <div className={s.row}>
        <button type="button" className="btn btn-line" onClick={() => decide("granted")}>Yes</button>
        <button type="button" className="btn btn-line" onClick={() => decide("denied")}>No</button>
      </div>
    </section>
  );
}

/** Footer link that reopens the choice, so a visitor can change their mind at any time. */
export function CookieSettingsButton() {
  return (
    <button type="button" className={s.settings} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
