/* The visitor's choice about tracking cookies (Google Analytics, Meta Pixel, LinkedIn Insight Tag).
   Stored in this browser only. No choice yet means none of them load. */

export type Choice = "granted" | "denied";

const KEY = "gream-cookie-consent";
export const OPEN_EVENT = "gream:consent-open";

export function readChoice(): Choice | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return v?.cookies === "granted" || v?.cookies === "denied" ? v.cookies : null;
  } catch {
    return null;
  }
}

export function saveChoice(cookies: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ cookies, at: new Date().toISOString() }));
  } catch {
    // Storage blocked: the choice lasts for this page only, and the banner asks again next time.
  }
}

/** Cookies Google Analytics (_ga, _ga_<id>, _gid) and the Meta Pixel (_fbp, _fbc) set on our own
    domain; removed when someone withdraws consent. LinkedIn's cookies live on its domain, not ours. */
export function clearTrackingCookies() {
  const host = location.hostname.replace(/^www\./, "");
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^(_ga|_gid|_fbp|_fbc)/.test(n));
  for (const name of names) {
    for (const domain of ["", `; domain=.${host}`, `; domain=${location.hostname}`]) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  }
}
