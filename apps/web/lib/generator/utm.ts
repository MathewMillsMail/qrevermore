/**
 * Campaign tags (UTM) added to a link, so scans show up as visits in the site's own analytics.
 * Pure text work: everything else in the link stays exactly as it was typed.
 */
export interface UtmTags {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
}

export const NO_UTM: UtmTags = {
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
  utmTerm: '',
  utmContent: '',
};

/** The query parameter of each tag, in the usual order. */
export const UTM_PARAMS = {
  utmSource: 'utm_source',
  utmMedium: 'utm_medium',
  utmCampaign: 'utm_campaign',
  utmTerm: 'utm_term',
  utmContent: 'utm_content',
} as const satisfies Record<keyof UtmTags, string>;

export const UTM_KEYS = Object.keys(UTM_PARAMS) as Array<keyof UtmTags>;

/** The medium when the visitor sets other tags but not this one. */
export const DEFAULT_MEDIUM = 'qr';

/** A scheme other than http(s), like mailto: or tel: (but not "example.com:8080"). */
const OTHER_SCHEME = /^(?!https?:)[a-z][a-z0-9+.-]*:(?!\d{1,5}(?:[/?#]|$))/i;

/** "base", its query without "?", and its fragment with "#". */
function split(link: string) {
  const hash = link.indexOf('#');
  const fragment = hash < 0 ? '' : link.slice(hash);
  const rest = hash < 0 ? link : link.slice(0, hash);
  const mark = rest.indexOf('?');
  return {
    base: mark < 0 ? rest : rest.slice(0, mark),
    params:
      mark < 0
        ? []
        : rest
            .slice(mark + 1)
            .split('&')
            .filter(Boolean),
    fragment,
  };
}

const nameOf = (param: string) => (param.split('=')[0] ?? '').toLowerCase();

export const hasUtm = (tags: UtmTags) => UTM_KEYS.some((key) => tags[key].trim() !== '');

/**
 * The link with the tags in its query, before any fragment. A tag replaces the same one already
 * in the link; empty tags change nothing, and neither do links that aren't web pages.
 */
export function addUtm(input: string, tags: UtmTags): string {
  const link = input.trim();
  if (!link || !hasUtm(tags) || OTHER_SCHEME.test(link)) return input;
  const { base, params, fragment } = split(link);
  const medium = tags.utmMedium.trim() || DEFAULT_MEDIUM;
  const added = UTM_KEYS.map((key) => [
    UTM_PARAMS[key],
    key === 'utmMedium' ? medium : tags[key].trim(),
  ]).filter(([, value]) => value) as Array<[string, string]>;
  const replaced = new Set(added.map(([name]) => name));
  const query = [
    ...params.filter((param) => !replaced.has(nameOf(param))),
    ...added.map(([name, value]) => `${name}=${encodeURIComponent(value)}`),
  ].join('&');
  // "example.com" + a query reads better, and works everywhere, with the slash of its home page.
  const path = /^(?:https?:\/\/)?[^/]+$/i.test(base) ? `${base}/` : base;
  return `${path}?${query}${fragment}`;
}

/** The link without any UTM tag, to show it to people (the text under the code). */
export function withoutUtm(link: string): string {
  const { base, params, fragment } = split(link);
  const kept = params.filter((param) => !nameOf(param).startsWith('utm_'));
  if (kept.length === params.length) return link;
  return `${base}${kept.length ? `?${kept.join('&')}` : ''}${fragment}`;
}

/** Ready-made tags: where the code is printed. The medium is always `qr`. */
export const UTM_PRESETS = {
  poster: 'poster',
  flyer: 'flyer',
  businessCard: 'business-card',
  packaging: 'packaging',
  tableTent: 'table-tent',
  event: 'event',
} as const;
