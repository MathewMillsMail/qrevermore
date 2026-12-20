/** Query parameters that only track a campaign or a click: the page is the same without them. */
const TRACKING =
  /^(?:utm_[a-z_]+|fbclid|gclid|gbraid|wbraid|dclid|msclkid|yclid|mc_cid|mc_eid|igshid|si|_hsenc|_hsmi|mkt_tok|ref_src)$/i;

/**
 * The link without its tracking parameters, written the way it was typed (with or without its
 * scheme), or null when there are none. Fewer characters make a smaller, easier code.
 */
export function stripTracking(input: string): string | null {
  const typed = input.trim();
  const scheme = /^https?:\/\//i.test(typed);
  let url: URL;
  try {
    url = new URL(scheme ? typed : `https://${typed}`);
  } catch {
    return null;
  }
  const keys = [...url.searchParams.keys()];
  if (!keys.some((key) => TRACKING.test(key))) return null;
  for (const key of keys) if (TRACKING.test(key)) url.searchParams.delete(key);
  let out = url.toString();
  if (!url.search) out = out.replace(/\?$/, '');
  if (!scheme) out = out.replace(/^https:\/\//, '');
  // Keep a bare domain bare: URL() adds a slash after it.
  if (!/\/$/.test(typed.split(/[?#]/)[0] ?? '') && url.pathname === '/')
    out = out.replace(/\/(?=[?#]|$)/, '');
  return out;
}
