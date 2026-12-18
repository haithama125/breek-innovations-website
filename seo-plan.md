> **Superseded (note added 2026-12-17).** This plan predates the December 2026 repositioning of Breek Innovations to a social-media-only agency (short-form video, social media management, paid social ads, strategy and reporting). Its keyword targets and page map are superseded and should not be used as a backlog. It is kept for reference only.

# Breek Innovations — SEO plan

Written 2026-12-08. Companion to the technical fixes already landed in this branch (BreadcrumbList + OfferCatalog + DMV `areaServed` schema, keyword meta upgrades, `/faq` H1, apple-touch-icon).

**Build status (updated 2026-12-08):** All phase 1–3 landing pages and all 10 insight articles are now shipped. None are linked from the home page or main nav — they exist as standalone SEO funnels that point toward `/` via CTAs. See §9 for the as-built map.

This doc is a prioritized backlog you can work through over 4–8 weeks. Do them in order — foundation first, then landers, then insights. Expect the first measurable movement in Google Search Console at 4–6 weeks for new/edited pages, 8–12 weeks for competitive queries.

---

## 1. Target keywords

### National / primary (home + /geo + /faq)

Core service cluster — moderate-to-high intent, moderate difficulty. Rank for these first.

| Query | Type | Current page |
|---|---|---|
| local SEO agency for small business | commercial | `/` |
| Google Business Profile optimization service | commercial | `/` |
| Google Business Profile management | commercial | `/` |
| generative engine optimization agency | commercial | `/geo/` |
| GEO agency | commercial | `/geo/` |
| answer engine optimization (AEO) | commercial | `/geo/` |
| ChatGPT SEO for local business | informational | `/geo/` |
| how to get listed on ChatGPT | informational | needs new post |
| Perplexity SEO | informational | `/geo/` |
| Google AI Overviews optimization | informational | `/geo/` |
| AI visibility report free | lead magnet | `/` (lead form) |
| small business marketing dashboard | commercial | `/` |
| marketing analytics for small business | commercial | `/` |
| local marketing agency pricing | commercial | `/faq/` |
| GEO vs SEO | informational | `/faq/` |

### DMV regional (expanded landers)

The `/social-media-marketing-dmv/` page now targets "DMV social media marketing" plus DC/MD/VA. Add dedicated city landers for the queries below — each one is low volume individually, but together they own the region.

| Query | Proposed page |
|---|---|
| local SEO agency Washington DC | `/local-seo-washington-dc/` |
| Google Business Profile management DC | `/local-seo-washington-dc/` |
| social media marketing Arlington VA | `/local-marketing-arlington-va/` |
| marketing agency Bethesda MD | `/local-marketing-bethesda-md/` |
| restaurant marketing DC | `/restaurant-marketing-washington-dc/` |
| med spa marketing DMV | `/med-spa-marketing-dmv/` |
| dental practice marketing Northern Virginia | `/dental-marketing-northern-virginia/` |

### Industry landers (national, long-tail)

Already have `/restaurant-apps/`. Add these over time:

- `/dental-practice-marketing/` — "dental practice marketing agency", "dental Google Business Profile"
- `/medical-spa-marketing/` — "med spa marketing agency", "med spa SEO"
- `/home-services-marketing/` — "HVAC/plumber/electrician local SEO"
- `/law-firm-marketing/` — "law firm local SEO", "law firm GEO"
- `/salon-and-barbershop-marketing/`
- `/fitness-studio-marketing/`

### Lead-magnet / tool pages (fast wins)

The AI visibility report form is already the main CTA. Give it a dedicated indexable landing page so it can rank for "free AI visibility report / audit":

- `/free-ai-visibility-report/` — standalone page, duplicates the home search bar as the primary action, adds trust copy and a sample report snippet
- `/google-business-profile-audit/` — same shape, different hook (people searching "free GBP audit")

---

## 2. Competitor snapshot

Pattern-matching the organic landscape for the queries above. Verify with a real SERP check before deciding where to invest.

| Competitor type | Example players | What they do that you don't yet |
|---|---|---|
| National local-SEO agencies (Whitespark, BrightLocal, Sterling Sky) | Rank for "local SEO" queries | Deep pillar pages on GBP, citations, review generation. 500+ posts in their knowledge base. |
| GEO-specific agencies (new entrants, mostly VC-backed) | Rank for "generative engine optimization" | Case studies on LLM citation lift. Thought-leadership posts on how LLMs pick sources. |
| Regional DMV agencies | Rank for city-level queries | City-specific case studies, local chamber citations, local backlinks. |
| SaaS blogs (Semrush, Ahrefs, Moz) | Dominate informational queries | High-authority educational content. Will outrank you on "GEO vs SEO" unless you go deep. |

**Where you can win cheaply:** GEO-related queries are still a new land-grab (low competition, rising volume). Publishing 4–6 strong GEO posts in the next 60 days could capture a meaningful share before the SaaS blogs catch up. See §4.

---

## 3. New pages to create — prioritized

Build in this order. Each page should include: H1 with the target query, 800–1,500 words of unique copy, Service + BreadcrumbList JSON-LD (use the `AudienceLanding` component as a template), internal links to `/` and to related services, one testimonial block, and an AI-visibility-report CTA.

### Phase 1 (weeks 1–3): quick wins

1. **`/free-ai-visibility-report/`** — Dedicated page for the lead magnet. Target: "free AI visibility report", "check my ChatGPT visibility", "AI SEO audit". Reuses the home search bar. Should rank fast because of high topical relevance and strong CTA signals.
2. **`/google-business-profile-audit/`** — Same structural pattern. Target: "free Google Business Profile audit", "GBP audit tool".
3. **`/local-seo-washington-dc/`** — Flagship DMV lander. Mirrors `/social-media-marketing-dmv/` structure but focuses on local SEO specifically.

### Phase 2 (weeks 3–6): regional expansion

4. **`/local-marketing-arlington-va/`**
5. **`/local-marketing-bethesda-md/`**
6. **`/restaurant-marketing-washington-dc/`** — Combines the `/restaurant-apps/` angle with the DMV lander approach.

### Phase 3 (weeks 6–10): industry depth

7. **`/dental-practice-marketing/`**
8. **`/medical-spa-marketing/`**
9. **`/home-services-marketing/`**

---

## 4. Blog / insights section

The biggest long-term lever. You currently have no informational content, so you can't rank for the top-of-funnel queries that produce the cheapest traffic. Set up `/insights/` as an index route with `/insights/[slug]/` posts.

Each post: 1,200–2,500 words, one clear thesis, original examples (your dashboard screenshots qualify), BlogPosting JSON-LD, author=Breek Innovations.

### Phase 1 (publish in the next 30 days)

Target the keyword gaps competitors haven't locked down yet.

1. **"How ChatGPT picks which local businesses to recommend"** — Target: "how does ChatGPT recommend businesses", "ChatGPT local search". High intent, rising volume.
2. **"GEO vs SEO: what's actually different (and what still works)"** — Target: "GEO vs SEO". The `/faq` entry is a start; a full post can rank.
3. **"The 5 Google Business Profile mistakes that kill local rankings"** — Target: "Google Business Profile optimization", "GBP tips". Evergreen workhorse.
4. **"What a good local marketing dashboard actually tracks"** — Target: "small business marketing dashboard", "local marketing KPIs". Positions the product.

### Phase 2 (next 60 days)

5. "How to get cited by Perplexity as a local business"
6. "Google AI Overviews are eating local SERPs — here's what to do about it"
7. "Why review replies matter more than review count for AI visibility"
8. "The honest cost of running local ads: what $1,200/mo in Meta buys a restaurant"

### Phase 3 (next 90 days)

9. Industry-specific GEO deep-dives (one per industry lander — "GEO for dental practices", etc.)
10. Quarterly "State of AI search for local business" report — most link-worthy piece on the site; pitch it to industry newsletters.

---

## 5. Internal linking plan

Rules to apply site-wide:

- Every service page links to at least 2 other service pages with keyword-rich anchor text (not "learn more"). Example on `/geo/`: "Our [local SEO agency](/) work pairs with GEO for owners who want full coverage." and "DMV owners can start with our [DC social media marketing](/social-media-marketing-dmv/) service."
- Every blog post links to at least 1 service page using the target keyword as anchor.
- Every service page links to the `/free-ai-visibility-report/` lander (once it exists) as a secondary CTA.
- Footer gets a "Services" column listing every service page by its target-keyword name.
- Header nav exposes `/geo/`, `/faq/`, and the new flagship DMV lander (currently only has /geo and services dropdown — verify).

---

## 6. Technical housekeeping — recurring

- Add each new page to `src/app/sitemap.ts` (priority 0.8 for service pages, 0.6 for blog posts).
- Submit the sitemap to Google Search Console and Bing Webmaster Tools after each batch of new pages.
- Watch Core Web Vitals in Search Console — the current site is fast, but image regressions from new landers can creep in. Use `next/image` everywhere, never raw `<img>`.
- Verify `og.png` renders for every new page (set custom OG images per page once you have >15 pages).
- Run a monthly Search Console query review: any page getting impressions but no clicks → rewrite the title/description.

---

## 7. Off-site (backlinks) — the slow lever

Rankings for "local SEO agency" and "GEO agency" are hard without links. Low-effort, high-value sources:

- **Industry directories** — Clutch, G2, GoodFirms, DesignRush, UpCity. Free profile = instant referring domain, plus lead flow.
- **Chamber of Commerce memberships** — DC, Montgomery County, Arlington chambers. Each one is a local .gov-adjacent link.
- **Guest posts** — pitch 2–3 small-business blogs per month (BBB, Main Street America, local chamber newsletters) with the GEO angle.
- **Podcasts** — the owner story + GEO angle is a fresh take; worth 1 podcast appearance per month.
- **Case studies with permission** — turn client wins into named case studies. Clients will link to their own case study, giving you a referring domain from a real local business site.

---

## 8. Measurement — what "working" looks like

Check these weekly in Google Search Console:

- **Impressions** for "generative engine optimization", "GEO agency", "local SEO agency DMV", "Google Business Profile management" — target: all four above 50 impressions/week by week 8.
- **Clicks** to `/geo/` and `/social-media-marketing-dmv/` — target: 20+ clicks/week each by week 12.
- **Pages indexed** — every new page should be indexed within 7 days of publishing. If not, re-submit via GSC URL Inspection.
- **AI visibility report conversions** — the real revenue metric. Track form submissions tagged with `source=hero`, `source=dmv`, etc. in the existing `/api/report-request` pipeline.

If after 90 days a page is getting impressions but zero clicks, the title/description is wrong — rewrite before touching the body copy.

---

## 9. As-built map (2026-12-08)

All of the pages below are live, in the sitemap, and **not linked from the homepage or main nav** — they exist to pull organic traffic and funnel toward `/` through in-page CTAs ("See the full Breek system →") and the free-report search bar.

### Landing pages
- `/free-ai-visibility-report/` — lead magnet lander
- `/google-business-profile-audit/` — audit lander (second lead magnet)
- `/local-seo-washington-dc/` — DC regional lander, LocalBusiness `areaServed` schema
- `/local-marketing-arlington-va/` — Arlington regional, `areaServed` schema
- `/local-marketing-bethesda-md/` — Bethesda regional, `areaServed` schema
- `/restaurant-marketing-washington-dc/` — DC restaurant vertical
- `/dental-practice-marketing/` — dental vertical, national
- `/medical-spa-marketing/` — med spa vertical, national
- `/home-services-marketing/` — HVAC/plumbing/electric/roofing vertical, national

Each lander uses the shared `LeadLanding` component and ships with `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD. The DMV-area landers also emit a `ProfessionalService` with `areaServed` for the specific city/neighborhoods.

### Insights (articles)
- `/insights/` — index page with `Blog` JSON-LD
- `/insights/state-of-ai-search-local-business-2026/`
- `/insights/how-chatgpt-picks-local-businesses/`
- `/insights/geo-vs-seo/`
- `/insights/google-business-profile-mistakes/`
- `/insights/google-ai-overviews-local-serps/`
- `/insights/get-cited-by-perplexity/`
- `/insights/review-replies-ai-visibility/`
- `/insights/local-marketing-dashboard-kpis/`
- `/insights/local-ad-spend-1200-meta-restaurant/`
- `/insights/geo-for-dental-practices/`

Each article uses the shared `Article` component with `BlogPosting` + `BreadcrumbList` JSON-LD. Posts cross-link to 3 related articles and have a mid-article CTA block pointing to `/` plus the free-report search bar.

### Content metadata lives in
- `src/lib/insights.ts` — single source of truth for the article list (title, dek, date, category, reading time)
- `src/app/sitemap.ts` — reads from `insights.ts`, so adding a new post updates the sitemap automatically

### Deliberately NOT linked from home
By design, none of the above pages appear in:
- the home page content
- the header nav
- the footer (unchanged from original — only legal/service anchors)

They only link TO the home via logo clicks, mid-page CTAs, and final-section CTAs. This keeps the home page's conversion flow clean and treats these pages as pure acquisition funnels.

### Next moves to consider
- Submit updated sitemap to Google Search Console and Bing Webmaster Tools
- Add per-page OG images (currently all share `/og.png`) once you have >15 pages indexed
- Monitor which landers and articles attract impressions in GSC at week 4–6; double down on the breakout winners with additional related articles
- Backlinks: see §7. Directory submissions and local blog outreach matter more than new on-site content at this point.
