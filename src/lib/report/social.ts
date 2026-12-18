// Social profile discovery for the Social Visibility Report.
//
// Two sources, and only two:
//   1. Links on the home page of the business's own website (fetched here).
//   2. The handle or profile link the person typed into the form (parsed,
//      never fetched and never verified).
//
// We do not open Instagram, Facebook, TikTok or YouTube. So "not found" means
// "we did not find a link or a handle", not "this business has no account".
// Everything downstream must word it that way.

import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";
import { SITE_URL } from "../site";
import { SOCIAL_PLATFORMS, type SocialPlatformId } from "./contract";
import type {
  PlatformPresence,
  SocialPresence,
  SocialSource,
  WebsiteCheck,
} from "./types";

const FETCH_TIMEOUT_MS = 6_000;
const MAX_BODY_BYTES = 1_500_000;
const MAX_REDIRECTS = 3;
const MAX_CANDIDATE_LINKS = 4_000;

const USER_AGENT = `Mozilla/5.0 (compatible; BreekSocialReport/1.0; +${SITE_URL})`;

export type ParsedProfile = {
  platform: SocialPlatformId;
  /** Canonical profile URL. */
  url: string;
  handle: string;
};

/* -------------------------------------------------------------------------- */
/* Host safety                                                                */
/* -------------------------------------------------------------------------- */

export type UrlSafety =
  | { ok: true; url: URL }
  | { ok: false; reason: string };

// Names that only resolve inside a private network, or are reserved.
const BLOCKED_HOST_SUFFIXES = [
  ".localhost",
  ".local",
  ".localdomain",
  ".internal",
  ".intranet",
  ".lan",
  ".home",
  ".corp",
  ".home.arpa",
  ".test",
  ".invalid",
  ".example",
  ".onion",
];

const privateRanges = new BlockList();
for (const [net, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
] as const) {
  privateRanges.addSubnet(net, prefix, "ipv4");
}
for (const [net, prefix] of [
  ["::", 128],
  ["::1", 128],
  ["64:ff9b::", 96],
  ["2001:db8::", 32],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
] as const) {
  privateRanges.addSubnet(net, prefix, "ipv6");
}

/** True for loopback, private, link-local, multicast and reserved addresses. */
export function isPrivateAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return privateRanges.check(address, "ipv4");
  if (family === 6) {
    const mapped = address.toLowerCase().match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return privateRanges.check(mapped[1], "ipv4");
    return privateRanges.check(address, "ipv6");
  }
  return true; // not an IP at all: treat as unsafe
}

/**
 * Static check, no network. Allows only plain http(s) URLs on a public-looking
 * host name. Raw IP addresses are refused outright (a real business website
 * has a domain name), which also covers every numeric spelling of loopback and
 * private addresses, because the URL parser normalises them to dotted form.
 */
export function checkUrlSafety(raw: string): UrlSafety {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return { ok: false, reason: "not a valid URL" };
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { ok: false, reason: `scheme not allowed (${url.protocol})` };
  }
  if (url.username || url.password) {
    return { ok: false, reason: "credentials in URL" };
  }
  if (url.port !== "") {
    return { ok: false, reason: `non-standard port (${url.port})` };
  }
  const host = url.hostname.toLowerCase().replace(/\.+$/, "");
  if (!host) return { ok: false, reason: "empty host" };
  if (host.startsWith("[") || host.includes(":")) {
    return { ok: false, reason: "raw IPv6 address" };
  }
  if (isIP(host) !== 0 || /^\d+(\.\d+){3}$/.test(host)) {
    return { ok: false, reason: "raw IP address" };
  }
  if (!host.includes(".")) {
    return { ok: false, reason: "single-label host name" };
  }
  if (BLOCKED_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    return { ok: false, reason: "private or reserved host name" };
  }
  return { ok: true, url };
}

function rejectOnAbort(signal: AbortSignal): Promise<never> {
  return new Promise((_, reject) => {
    if (signal.aborted) {
      reject(new Error("aborted"));
      return;
    }
    signal.addEventListener("abort", () => reject(new Error("aborted")), {
      once: true,
    });
  });
}

/**
 * Resolves the host and refuses it if any address is private. This narrows,
 * but cannot fully close, the gap between check and connect (DNS can change in
 * between). The static rules above are the first line of defence.
 */
async function resolvesToPublicAddress(
  host: string,
  signal: AbortSignal,
): Promise<boolean> {
  try {
    const addresses = await Promise.race([
      lookup(host, { all: true }),
      rejectOnAbort(signal),
    ]);
    return (
      addresses.length > 0 &&
      addresses.every((a: { address: string }) => !isPrivateAddress(a.address))
    );
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/* Profile URL parsing                                                        */
/* -------------------------------------------------------------------------- */

const FILE_LIKE = /\.(js|css|php|html?|png|jpe?g|gif|svg|webp|ico|json|xml|txt)$/i;

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function pathSegments(url: URL): string[] {
  return url.pathname.split("/").filter(Boolean).map(safeDecode);
}

const INSTAGRAM_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
  "instagr.am",
  "www.instagr.am",
]);
// First path segments that are Instagram features, not accounts.
const INSTAGRAM_RESERVED = new Set([
  "p", "reel", "reels", "tv", "explore", "stories", "accounts", "direct",
  "about", "developer", "developers", "legal", "share", "sharer", "web",
  "challenge", "oauth", "privacy", "terms", "api", "static", "tags",
  "locations", "directory", "graphql", "emails", "press", "blog", "help",
  "ar", "s", "invites", "download", "lite", "session", "n", "create",
  "embed", "embed.js", "_n",
]);
const INSTAGRAM_TABS = new Set(["reels", "tagged", "feed", "channel", "guides"]);
const INSTAGRAM_HANDLE = /^[A-Za-z0-9._]{1,30}$/;

function parseInstagram(url: URL): ParsedProfile | null {
  const segs = pathSegments(url);
  if (segs.length === 0) return null;
  // instagram.com/_u/handle is the "open in app" form of a profile link.
  const [handle, tab, ...rest] = segs[0] === "_u" ? segs.slice(1) : segs;
  if (!handle || rest.length > 0) return null;
  if (INSTAGRAM_RESERVED.has(handle.toLowerCase())) return null;
  if (!INSTAGRAM_HANDLE.test(handle) || !/[A-Za-z0-9]/.test(handle)) return null;
  if (FILE_LIKE.test(handle)) return null;
  if (tab && !INSTAGRAM_TABS.has(tab.toLowerCase())) return null;
  const clean = handle.toLowerCase();
  return {
    platform: "instagram",
    url: `https://www.instagram.com/${clean}/`,
    handle: clean,
  };
}

const FACEBOOK_HOST =
  /^(?:(?:www|m|web|mobile|touch|mbasic|[a-z]{2}-[a-z]{2})\.)?facebook\.com$/;
const FACEBOOK_SHORT_HOSTS = new Set(["fb.com", "www.fb.com", "fb.me", "www.fb.me"]);
// First path segments that are Facebook features, share tools or trackers.
const FACEBOOK_RESERVED = new Set([
  "sharer", "sharer.php", "share", "share.php", "dialog", "plugins", "tr",
  "tr.php", "login", "login.php", "logout.php", "l.php", "lm.php", "events",
  "watch", "hashtag", "help", "policies", "policy", "policy.php", "privacy",
  "terms", "terms.php", "legal", "business", "ads", "adsmanager",
  "marketplace", "gaming", "groups", "group.php", "photo", "photo.php",
  "photos", "video", "videos", "video.php", "story.php", "permalink.php",
  "reel", "reels", "stories", "home.php", "home", "sem_campaigns", "2008",
  "notes", "note.php", "media", "games", "settings", "messages", "bookmarks",
  "fundraisers", "public", "search", "search.php", "recover", "r.php", "reg",
  "signup", "badges", "careers", "about", "directory", "places", "friends",
  "notifications", "saved", "memories", "live", "latest", "lite", "mobile",
  "connect", "fbml", "xfbml", "ajax", "common", "rsrc.php", "images",
  "favicon.ico", "facebook", "profile", "people", "pages", "pg", "p",
  "profile.php", "posts", "share_channel", "v", "email", "campaign", "docs",
  "gg", "instantgames", "crisisresponse", "coronavirus_info", "biz",
]);
// Tabs of a page. A third segment after one of these is an individual item.
const FACEBOOK_TABS = new Set([
  "about", "reviews", "menu", "services", "shop", "photos", "videos", "posts",
  "community", "events", "reels", "home", "info", "offers", "jobs", "live",
  "mentions", "followers", "locations",
]);
// Facebook asks for 5+ characters today, but older pages have shorter names.
const FACEBOOK_HANDLE = /^[A-Za-z0-9.\-]{3,100}$/;

function parseFacebook(url: URL): ParsedProfile | null {
  const segs = pathSegments(url);
  if (segs.length === 0) return null;
  const first = segs[0].toLowerCase();
  const base = "https://www.facebook.com";

  if (first === "profile.php") {
    const id = url.searchParams.get("id") ?? "";
    if (!/^\d{5,25}$/.test(id)) return null;
    return { platform: "facebook", url: `${base}/profile.php?id=${id}`, handle: id };
  }
  if (first === "pages" || first === "people") {
    // /pages/Business-Name/123456789 and /people/Business-Name/123456789
    const [, name, id] = segs;
    if (!name || !id || segs.length > 3 || !/^\d{5,25}$/.test(id)) return null;
    return {
      platform: "facebook",
      url: `${base}/${first}/${encodeURIComponent(name)}/${id}`,
      handle: name,
    };
  }
  if (first === "p") {
    // /p/Business-Name-100012345678901/ is a page, not a post, on Facebook.
    const slug = segs[1] ?? "";
    if (segs.length > 2 || !/^[^/]{1,120}-\d{6,25}$/.test(slug)) return null;
    return {
      platform: "facebook",
      url: `${base}/p/${encodeURIComponent(slug)}/`,
      handle: slug,
    };
  }

  // /pg/PageName/... is the old form of /PageName/...
  const rest = first === "pg" ? segs.slice(1) : segs;
  const [handle, tab, ...more] = rest;
  if (!handle || more.length > 0) return null;
  if (/^v\d+(\.\d+)?$/i.test(handle)) return null; // API version paths
  if (FACEBOOK_RESERVED.has(handle.toLowerCase())) return null;
  if (!FACEBOOK_HANDLE.test(handle) || FILE_LIKE.test(handle)) return null;
  if (tab && !FACEBOOK_TABS.has(tab.toLowerCase())) return null;
  return { platform: "facebook", url: `${base}/${handle}`, handle };
}

const TIKTOK_HOSTS = new Set(["tiktok.com", "www.tiktok.com", "m.tiktok.com"]);
const TIKTOK_HANDLE = /^[A-Za-z0-9._]{2,24}$/;

function parseTikTok(url: URL): ParsedProfile | null {
  const segs = pathSegments(url);
  // Only /@handle. /@handle/video/123 is a single post and is ignored.
  if (segs.length !== 1 || !segs[0].startsWith("@")) return null;
  const handle = segs[0].slice(1);
  if (!TIKTOK_HANDLE.test(handle)) return null;
  return {
    platform: "tiktok",
    url: `https://www.tiktok.com/@${handle}`,
    handle,
  };
}

const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);
const YOUTUBE_TABS = new Set([
  "videos", "shorts", "featured", "streams", "about", "playlists",
  "community", "live", "podcasts", "courses", "releases",
]);
// First path segments that are YouTube features, not channels.
const YOUTUBE_RESERVED = new Set([
  "watch", "embed", "shorts", "playlist", "results", "live", "feed",
  "iframe_api", "t", "s", "redirect", "hashtag", "clip", "post", "channel",
  "c", "user", "about", "ads", "premium", "music", "kids", "gaming", "tv",
  "account", "upload", "signin", "logout", "yt", "creators",
  "howyoutubeworks", "trends", "oembed", "player_api", "v", "e",
  "attribution_link", "subscription_center", "intl", "static", "api", "new",
  "paid_memberships", "reporthistory", "tos", "terms", "privacy", "movies",
  "live_chat", "index", "watch_videos", "view_play_list", "get_video_info",
  "youtubei", "opensearch", "yts", "img", "error", "signup",
  "supported_browsers", "playlists", "channels", "feeds", "jobs", "press",
  "copyright", "advertise", "dev", "help", "store", "shopping", "podcasts",
  "audiolibrary", "red", "originals", "learning", "fashion", "sports", "news",
  "vr", "360", "watch_popup", "source", "oops", "embed_live_stream", "share",
]);

function parseYouTube(url: URL): ParsedProfile | null {
  const segs = pathSegments(url);
  if (segs.length === 0 || segs.length > 2) return null;
  const [first, second] = segs;
  const base = "https://www.youtube.com";

  if (first.startsWith("@")) {
    if (!/^@[\p{L}\p{N}._\-·]{3,30}$/u.test(first)) return null;
    if (second && !YOUTUBE_TABS.has(second.toLowerCase())) return null;
    return { platform: "youtube", url: `${base}/${first}`, handle: first.slice(1) };
  }
  const kind = first.toLowerCase();
  if (kind === "channel") {
    if (!second || !/^UC[A-Za-z0-9_-]{20,24}$/.test(second)) return null;
    return { platform: "youtube", url: `${base}/channel/${second}`, handle: second };
  }
  if (kind === "c" || kind === "user") {
    if (!second || second.length > 100 || FILE_LIKE.test(second)) return null;
    return {
      platform: "youtube",
      url: `${base}/${kind}/${encodeURIComponent(second)}`,
      handle: second,
    };
  }
  // Legacy custom URL: youtube.com/BusinessName (single segment only).
  if (second) return null;
  if (YOUTUBE_RESERVED.has(kind) || FILE_LIKE.test(first)) return null;
  if (!/^[A-Za-z0-9_-]{3,50}$/.test(first)) return null;
  return { platform: "youtube", url: `${base}/${first}`, handle: first };
}

/**
 * Reads a URL and returns the profile or channel it points to, or null when
 * it is not one: share and intent links, single posts and videos, embeds,
 * tracking pixels, help and policy pages are all rejected.
 */
export function parseSocialProfileUrl(raw: string, base?: string): ParsedProfile | null {
  let url: URL;
  try {
    url = new URL(raw.trim(), base);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  const host = url.hostname.toLowerCase().replace(/\.+$/, "");

  if (INSTAGRAM_HOSTS.has(host)) return parseInstagram(url);
  if (FACEBOOK_HOST.test(host) || FACEBOOK_SHORT_HOSTS.has(host)) return parseFacebook(url);
  if (TIKTOK_HOSTS.has(host)) return parseTikTok(url);
  if (YOUTUBE_HOSTS.has(host)) return parseYouTube(url);
  return null;
}

const PLATFORM_DOMAIN =
  /(?:instagram\.com|instagr\.am|facebook\.com|fb\.com|fb\.me|tiktok\.com|youtube\.com)/i;

const PLATFORM_WORDS: Record<string, SocialPlatformId> = {
  instagram: "instagram",
  insta: "instagram",
  ig: "instagram",
  facebook: "facebook",
  fb: "facebook",
  tiktok: "tiktok",
  youtube: "youtube",
  yt: "youtube",
};

const DOMAIN_LIKE =
  /^www\.|\.(com|net|org|co|io|biz|us|info|me|ee|ly|app|shop|store|site|online|page|bio|link)$/i;

function profileFromHandle(
  platform: SocialPlatformId,
  handle: string,
): ParsedProfile | null {
  const clean = handle.replace(/^@+/, "");
  switch (platform) {
    case "instagram":
      return parseSocialProfileUrl(`https://www.instagram.com/${clean}/`);
    case "facebook":
      return parseSocialProfileUrl(`https://www.facebook.com/${clean}`);
    case "tiktok":
      return parseSocialProfileUrl(`https://www.tiktok.com/@${clean}`);
    case "youtube":
      return parseSocialProfileUrl(`https://www.youtube.com/@${clean}`);
  }
}

/**
 * Parses what the person typed. A URL is read by its domain. "tiktok: name"
 * style prefixes are honoured. A bare @handle or single word means Instagram.
 * Anything else (a sentence, a business name with spaces, another website)
 * is dropped. Nothing here is fetched.
 */
export function parseTypedHandle(raw: string | undefined | null): ParsedProfile | null {
  const text = (raw ?? "").trim().slice(0, 300);
  if (!text) return null;

  const urlMatch = text.match(
    /(?:https?:\/\/)?(?:[a-z0-9-]+\.)*(?:instagram\.com|instagr\.am|facebook\.com|fb\.com|fb\.me|tiktok\.com|youtube\.com)\/[^\s]*/i,
  );
  if (urlMatch) {
    const candidate = /^https?:\/\//i.test(urlMatch[0])
      ? urlMatch[0]
      : `https://${urlMatch[0]}`;
    return parseSocialProfileUrl(candidate.replace(/[),.;]+$/, ""));
  }
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text) || PLATFORM_DOMAIN.test(text)) {
    return null; // some other URL, or a platform home page with no profile
  }

  const prefixed = text.match(/^([A-Za-z]+)\s*[:\-@\s]\s*@?([A-Za-z0-9._\-]{2,50})$/);
  if (prefixed) {
    const platform = PLATFORM_WORDS[prefixed[1].toLowerCase()];
    if (platform) return profileFromHandle(platform, prefixed[2]);
  }

  const bare = text.replace(/^@+/, "");
  if (DOMAIN_LIKE.test(bare)) return null;
  // "instagram" on its own names a platform, not an account.
  if (bare.toLowerCase() in PLATFORM_WORDS) return null;
  return profileFromHandle("instagram", bare);
}

/* -------------------------------------------------------------------------- */
/* Link extraction                                                            */
/* -------------------------------------------------------------------------- */

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&#x2f;/gi, "/")
    .replace(/&#0*47;/g, "/")
    .replace(/&#x3a;/gi, ":")
    .replace(/&#0*58;/g, ":")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'");
}

// Site builders ship templates whose social icons point at the builder's own
// accounts (or at a placeholder) until the owner changes them. Those links say
// nothing about the business, so they are ignored.
const TEMPLATE_HANDLES = new Set([
  "wix", "wixstudio", "squarespace", "godaddy", "shopify", "weebly",
  "wordpress", "wordpressdotcom", "webflow", "duda", "jimdo", "elementor",
  "username", "yourusername", "yourpage", "yourhandle", "your-page",
  "yourprofile", "yourbusiness", "example", "handle", "profile", "page",
]);

/**
 * Finds links to Instagram, Facebook, TikTok and YouTube profiles in a page.
 * Looks at href attributes and at quoted URLs inside script blocks (JSON-LD
 * "sameAs" lists and the page data that site builders embed). When a platform
 * has several different profile links, the one linked most often wins, then
 * the first one seen.
 */
export function extractSocialLinks(
  html: string,
  baseUrl?: string,
): Partial<Record<SocialPlatformId, string>> {
  const page = html.replace(/<!--[\s\S]*?-->/g, " ");
  const base = baseUrl ?? "https://website.invalid/";
  const candidates: string[] = [];

  const hrefPattern = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`]+))/gi;
  for (const match of page.matchAll(hrefPattern)) {
    if (candidates.length >= MAX_CANDIDATE_LINKS) break;
    const value = match[1] ?? match[2] ?? match[3] ?? "";
    if (PLATFORM_DOMAIN.test(value)) candidates.push(decodeEntities(value));
  }

  const scriptPattern = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const quotedUrl = /["'](https?:(?:\\u002[fF]|\\\/|\/){2}[^"'\s<>]+)["']/g;
  for (const block of page.matchAll(scriptPattern)) {
    if (candidates.length >= MAX_CANDIDATE_LINKS) break;
    if (!PLATFORM_DOMAIN.test(block[1])) continue;
    for (const match of block[1].matchAll(quotedUrl)) {
      if (candidates.length >= MAX_CANDIDATE_LINKS) break;
      const value = match[1].replace(/\\u002[fF]/g, "/").replace(/\\\//g, "/");
      if (PLATFORM_DOMAIN.test(value)) candidates.push(value);
    }
  }

  const tally = new Map<string, { platform: SocialPlatformId; count: number; order: number }>();
  candidates.forEach((candidate, order) => {
    const profile = parseSocialProfileUrl(candidate, base);
    if (!profile || TEMPLATE_HANDLES.has(profile.handle.toLowerCase())) return;
    const seen = tally.get(profile.url);
    if (seen) seen.count += 1;
    else tally.set(profile.url, { platform: profile.platform, count: 1, order });
  });

  const best: Partial<Record<SocialPlatformId, { url: string; count: number; order: number }>> = {};
  for (const [url, entry] of tally) {
    const current = best[entry.platform];
    if (
      !current ||
      entry.count > current.count ||
      (entry.count === current.count && entry.order < current.order)
    ) {
      best[entry.platform] = { url, count: entry.count, order: entry.order };
    }
  }

  const result: Partial<Record<SocialPlatformId, string>> = {};
  for (const { id } of SOCIAL_PLATFORMS) {
    const hit = best[id];
    if (hit) result[id] = hit.url;
  }
  return result;
}

/* -------------------------------------------------------------------------- */
/* Fetching the website                                                       */
/* -------------------------------------------------------------------------- */

export type HomePageResult =
  | { ok: true; html: string; finalUrl: string; complete: boolean; bytes: number }
  | { ok: false; reason: string };

async function discardBody(res: Response): Promise<void> {
  try {
    await res.body?.cancel();
  } catch {
    // nothing to clean up
  }
}

async function readCapped(
  res: Response,
  maxBytes: number,
): Promise<{ text: string; complete: boolean; bytes: number }> {
  const reader = res.body?.getReader();
  if (!reader) return { text: "", complete: true, bytes: 0 };
  const chunks: Uint8Array[] = [];
  let total = 0;
  let complete = false;
  try {
    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done) {
        complete = true;
        break;
      }
      if (!value) continue;
      const room = maxBytes - total;
      const piece = value.byteLength > room ? value.subarray(0, room) : value;
      chunks.push(piece);
      total += piece.byteLength;
    }
  } catch {
    // Timed out or the connection dropped: keep what arrived, marked partial.
    complete = false;
  } finally {
    reader.cancel().catch(() => {});
  }
  const text = new TextDecoder("utf-8", { fatal: false }).decode(
    Buffer.concat(chunks),
  );
  return { text, complete, bytes: total };
}

/**
 * Fetches a website home page with the safety rules applied at every hop:
 * http(s) only, public host names only, at most 3 redirects, 6 seconds in
 * total, and no more than about 1.5 MB of body read. Never throws.
 */
export async function fetchHomePage(startUrl: string): Promise<HomePageResult> {
  const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
  let current = startUrl;

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      const safety = checkUrlSafety(current);
      if (!safety.ok) return { ok: false, reason: `blocked: ${safety.reason}` };
      if (!(await resolvesToPublicAddress(safety.url.hostname, signal))) {
        return { ok: false, reason: "blocked: host does not resolve to a public address" };
      }

      const res = await fetch(safety.url, {
        method: "GET",
        redirect: "manual",
        cache: "no-store",
        signal,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
          "Accept-Language": "en-US,en;q=0.8",
        },
      });

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get("location");
        await discardBody(res);
        if (!location) return { ok: false, reason: "redirect without a location" };
        try {
          current = new URL(location, safety.url).toString();
        } catch {
          return { ok: false, reason: "redirect to an invalid URL" };
        }
        continue;
      }

      if (!res.ok) {
        await discardBody(res);
        return { ok: false, reason: `status ${res.status}` };
      }

      const type = res.headers.get("content-type") ?? "";
      if (type && !/text\/html|application\/xhtml\+xml/i.test(type)) {
        await discardBody(res);
        return { ok: false, reason: `not an HTML page (${type.split(";")[0]})` };
      }

      const body = await readCapped(res, MAX_BODY_BYTES);
      return {
        ok: true,
        html: body.text,
        finalUrl: safety.url.toString(),
        // Hitting the size cap still counts as a full read of what we allow.
        complete: body.complete || body.bytes >= MAX_BODY_BYTES,
        bytes: body.bytes,
      };
    }
    return { ok: false, reason: "too many redirects" };
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    return {
      ok: false,
      reason: name === "TimeoutError" || name === "AbortError" ? "timed out" : "request failed",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Putting it together                                                        */
/* -------------------------------------------------------------------------- */

function displayHost(raw: string): string | null {
  try {
    return new URL(raw).hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return null;
  }
}

/** Pure: merges what the website showed with what the person typed. */
export function buildSocialPresence(input: {
  websiteLinks?: Partial<Record<SocialPlatformId, string>>;
  /** Set when the business lists a social profile as its website. */
  listedProfile?: ParsedProfile | null;
  typed?: ParsedProfile | null;
  websiteCheck: WebsiteCheck;
  websiteHost?: string | null;
}): SocialPresence {
  const platforms: PlatformPresence[] = SOCIAL_PLATFORMS.map(({ id, label }) => {
    let url: string | null = null;
    let source: SocialSource | null = null;
    // Strongest evidence first: something we saw beats something we were told.
    if (input.websiteLinks?.[id]) {
      url = input.websiteLinks[id] ?? null;
      source = "website-link";
    } else if (input.listedProfile?.platform === id) {
      url = input.listedProfile.url;
      source = "listed-website";
    } else if (input.typed?.platform === id) {
      url = input.typed.url;
      source = "typed-handle";
    }
    return { platform: id, label, found: url !== null, url, source };
  });
  return {
    platforms,
    websiteCheck: input.websiteCheck,
    websiteHost: input.websiteHost ?? null,
  };
}

/**
 * Finds the business's social profiles from its website and the typed handle.
 * Never throws: when the website cannot be read the result says so
 * (websiteCheck "failed") instead of pretending nothing is there.
 */
export async function discoverSocialProfiles(input: {
  website?: string | null;
  typedHandle?: string | null;
}): Promise<SocialPresence> {
  const typed = parseTypedHandle(input.typedHandle);
  const website = (input.website ?? "").trim();

  if (!website) {
    return buildSocialPresence({ typed, websiteCheck: "no-website" });
  }

  try {
    // Many small businesses list their Facebook or Instagram page as their
    // website. That tells us about one profile; there is no site to scan.
    const listedProfile = parseSocialProfileUrl(website);
    const host = displayHost(website);
    if (listedProfile || (host && PLATFORM_DOMAIN.test(host))) {
      return buildSocialPresence({
        listedProfile,
        typed,
        websiteCheck: "is-social-profile",
        websiteHost: host,
      });
    }

    const page = await fetchHomePage(website);
    if (!page.ok) {
      console.warn("[report] website check failed:", page.reason);
      return buildSocialPresence({ typed, websiteCheck: "failed", websiteHost: host });
    }

    const websiteLinks = extractSocialLinks(page.html, page.finalUrl);
    const foundAny = Object.keys(websiteLinks).length > 0;
    // A cut-off read with nothing found proves nothing, so call it failed.
    const websiteCheck: WebsiteCheck = foundAny || page.complete ? "checked" : "failed";
    return buildSocialPresence({
      websiteLinks,
      typed,
      websiteCheck,
      websiteHost: displayHost(page.finalUrl) ?? host,
    });
  } catch (err) {
    console.error("[report] social discovery failed", err);
    return buildSocialPresence({
      typed,
      websiteCheck: "failed",
      websiteHost: displayHost(website),
    });
  }
}
