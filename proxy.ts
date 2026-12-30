import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The time machine. The site has five eras: 1995 is this Next.js app (the live
 * site), and 1986, 2002, 2014 and Now are static pages generated from
 * era-system/ into public/_eras/ (npm run eras, before dev and build).
 *
 * - A link with ?era=<id> picks an era: it's remembered in the `era` cookie and
 *   that request is served in the era straight away (no redirect, so it works
 *   even with cookies off).
 * - Otherwise the cookie decides. No cookie → Now (DEFAULT), so first visits,
 *   search engines and link previews get Now. Picking Now clears the cookie;
 *   picking any other year, 1995 included, sets it.
 * - A page in another era is a rewrite, so the URL never changes: /work stays
 *   /work in every year.
 *
 * Next strips its internal RSC headers before a proxy runs, so a client-side
 * navigation inside the 1995 app can't be told apart from a page load. That's
 * fine: while the cookie says 1995 nothing is rewritten, and if a 1995 tab is
 * still open after you've switched to another year, Next sees HTML instead of
 * its data and falls back to a full page load, which lands in that year.
 */

const ERAS = ["1986", "1995", "2002", "2014", "now"] as const;
type Era = (typeof ERAS)[number];
const LIVE: Era = "1995"; // the Next.js app: served as is, never rewritten
// Where a first visit lands (Shareef's call, Dec 2026: Now reads as current).
// Keep in step with `eras.default` in era-system/content/site.json.
const DEFAULT: Era = "now";
const COOKIE = "era";

const isEra = (v: string | null | undefined): v is Era => !!v && (ERAS as readonly string[]).includes(v);

// Retired case studies. Redirect before any era rewrite, so a remembered era
// cookie cannot send /work/roomy at a missing HTML file.
const RETIRED_WORK = new Set(["/work/roomy", "/work/form", "/work/omni-cast-ai", "/work/instagram-local"]);

// the page's file in public/_eras/<era>/
const fileFor = (pathname: string) => {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return "index.html";
  return p.slice(1) + ".html"; // work, about, work/<slug>
};

// Website projects tell their story on their own site. Before any era rewrite: no era has a page for them.
const WEBSITE_STORIES: Record<string, string> = {
  "/work/food-nation": "https://food-nation-concept.vercel.app/case-study.html",
};

// Study pages that aren't published yet but already have links out in the
// world. A temporary redirect, so nothing caches it once the page exists.
const UNPUBLISHED_WORK = new Set<string>([]);

export function proxy(request: NextRequest) {
  const { nextUrl, cookies } = request;
  const path = nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (WEBSITE_STORIES[path]) return NextResponse.redirect(WEBSITE_STORIES[path], 307);
  if (RETIRED_WORK.has(path) || UNPUBLISHED_WORK.has(path)) {
    const url = nextUrl.clone();
    url.pathname = "/work";
    return NextResponse.redirect(url, RETIRED_WORK.has(path) ? 308 : 307);
  }
  // A link pasted at the end of a sentence picks up the full stop ("/work/mizan."):
  // drop trailing punctuation and send it on to the real page.
  const trimmed = path.replace(/[.,;:!?)'"]+$/, "");
  if (trimmed !== path && trimmed.startsWith("/work/")) {
    const url = nextUrl.clone();
    url.pathname = trimmed;
    return NextResponse.redirect(url, 308);
  }

  const asked = nextUrl.searchParams.get("era");
  const picked = isEra(asked) ? asked : null;
  const era: Era = picked ?? (isEra(cookies.get(COOKIE)?.value) ? (cookies.get(COOKIE)!.value as Era) : DEFAULT);

  let res: NextResponse;
  if (era === LIVE) {
    res = NextResponse.next();
  } else {
    res = NextResponse.rewrite(new URL(`/_eras/${era}/${fileFor(nextUrl.pathname)}`, request.url));
    // search engines index the default era, the one they're served
    if (era !== DEFAULT) res.headers.set("X-Robots-Tag", "noindex");
    res.headers.set("Cache-Control", "private, no-cache");
  }

  if (picked) {
    if (picked === DEFAULT) res.cookies.delete(COOKIE);
    else res.cookies.set(COOKIE, picked, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return res;
}

// Only the pages every era has. Everything else (assets, _next, the API, OG images) never reaches the proxy.
export const config = {
  matcher: ["/", "/work", "/about", "/work/:slug"],
};
