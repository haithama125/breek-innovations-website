import type {
  PlaceResult,
  ReportCopy,
  Scores,
  Tier,
  WeakPoint,
} from "./types";

const DEFAULT_MODEL = "anthropic/claude-sonnet-4.5";

const TIER_VALUES: Tier[] = ["Essentials", "Growth", "Powerhouse"];

const SERVICE_MENU = `Breek plans (what each weak point can map to):
- Essentials ($600/mo): Google Business Profile upkeep, 4 Google posts/month, review replies, 8 social posts/month, monthly AI visibility check, quarterly strategy call.
- Growth ($1,200/mo): everything in Essentials + listings kept in sync everywhere, local-SEO site fixes, 2 AI-ready local articles/month, Meta ads (Instagram + Facebook), monthly 45-min strategy call.
- Powerhouse ($2,000/mo): everything in Growth + full GEO program (4 AI-ready articles/month, competitor tracking, citation building), Meta + Google ads, monthly email/SMS campaign, AI assistant that knows the business, calls every 2 weeks.`;

function buildPrompt(input: {
  businessName: string;
  place: PlaceResult | null;
  scores: Scores;
}): string {
  const { businessName, place, scores } = input;
  const signals = [
    `Business name: ${place?.name || businessName}`,
    `Primary category: ${place?.primaryType ?? "unspecified"}`,
    `Address: ${place?.address ?? "not available"}`,
    `Google rating: ${place?.rating ?? "none"}`,
    `Review count: ${place?.reviewCount ?? "unknown"}`,
    `Website: ${place?.website ? place.website : "no website detected"}`,
    `Phone listed: ${place?.phone ? "yes" : "no"}`,
  ].join("\n");

  const scoreBlock = [
    `Overall: ${scores.overall}/100 (${scores.grade})`,
    `Google Search sub-score: ${scores.search}/100`,
    `Google Maps sub-score: ${scores.maps}/100`,
    `Website sub-score: ${scores.website}/100`,
    `AI search sub-score: ${scores.ai}/100`,
  ].join("\n");

  return `You are writing a 1-page visibility report for a local small business. You must be factual: only cite information that is supported by the signals below. Do not invent competitors, specific numbers, or facts that aren't given.

SIGNALS
${signals}

SCORES WE'VE COMPUTED
${scoreBlock}

${SERVICE_MENU}

TASK
Write JSON with:
- "headline": one sentence summarizing the overall visibility picture (max 110 chars). Be direct about the gap where there is one.
- "momentum": one sentence on what is actually working, based on the signals (max 120 chars). If nothing is working well, say so honestly in one sentence — do NOT invent positives.
- "weakPoints": array of exactly 3 items, ranked by impact. Each item:
    - "weakPoint": a specific weakness grounded in the signals (max 90 chars). No generic platitudes.
    - "impact": one sentence on the business consequence (max 130 chars).
    - "fix": one sentence on exactly what Breek does to fix it (max 150 chars). Be concrete about the activity, not just the outcome.
    - "tier": which plan this fix lives in — "Essentials", "Growth", or "Powerhouse".

Rules:
- Each weakPoint must be grounded in a signal (no website → website weak point; low review count → review weak point; etc.).
- Prefer specific numbers where you can read them from the signals.
- Choose the LOWEST tier that genuinely includes the fix. If the fix is paid ads, use Growth; if it's a full GEO program with articles + citations, use Powerhouse.
- Return ONLY valid JSON, no markdown, no prose outside the JSON object.`;
}

function coerceTier(value: unknown): Tier {
  if (typeof value === "string") {
    const match = TIER_VALUES.find(
      (t) => t.toLowerCase() === value.trim().toLowerCase(),
    );
    if (match) return match;
  }
  return "Growth";
}

function trim(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const t = value.trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + "…" : t;
}

function normalizeCopy(
  raw: unknown,
  fallback: ReportCopy,
): ReportCopy {
  if (!raw || typeof raw !== "object") return fallback;
  const obj = raw as Record<string, unknown>;

  const rawWeak = Array.isArray(obj.weakPoints) ? obj.weakPoints : [];
  const weakPoints: WeakPoint[] = rawWeak
    .slice(0, 3)
    .map((item) => {
      const r = (item ?? {}) as Record<string, unknown>;
      return {
        weakPoint: trim(r.weakPoint, 110),
        impact: trim(r.impact, 160),
        fix: trim(r.fix, 180),
        tier: coerceTier(r.tier),
      };
    })
    .filter((w) => w.weakPoint && w.fix);

  if (weakPoints.length === 0) return fallback;

  while (weakPoints.length < 3) {
    weakPoints.push(fallback.weakPoints[weakPoints.length]);
  }

  return {
    headline: trim(obj.headline, 140) || fallback.headline,
    momentum: trim(obj.momentum, 150) || fallback.momentum,
    weakPoints,
  };
}

function fallbackCopy(input: {
  businessName: string;
  place: PlaceResult | null;
  scores: Scores;
}): ReportCopy {
  const { place, scores } = input;
  const weakPoints: WeakPoint[] = [];

  if (!place?.website) {
    weakPoints.push({
      weakPoint: "No website detected on your Google listing",
      impact: "Without a site, you lose the customers who click through from Maps and from AI search citations.",
      fix: "We build a lean, AI-readable site that mirrors your listing and feeds GEO + local SEO.",
      tier: "Growth",
    });
  } else {
    weakPoints.push({
      weakPoint: "Website not yet AI-readable",
      impact: "ChatGPT and Google AI Overviews rarely cite pages without structured entity data.",
      fix: "We rework your site with structured data, clear entities, and AI-ready local pages.",
      tier: "Growth",
    });
  }

  if ((place?.reviewCount ?? 0) < 25) {
    weakPoints.push({
      weakPoint: "Thin review volume vs. category norm",
      impact: "Low review counts push you below competitors in the Maps 3-pack and in AI recommendations.",
      fix: "Essentials handles review replies + a monthly review-growth campaign to compound social proof.",
      tier: "Essentials",
    });
  } else if ((place?.rating ?? 0) < 4.3) {
    weakPoints.push({
      weakPoint: "Average rating below the category sweet spot",
      impact: "A sub-4.3 average quietly filters you out of a lot of near-me searches on Maps.",
      fix: "We reply to every review, surface negatives privately, and run a monthly review-growth campaign.",
      tier: "Essentials",
    });
  } else {
    weakPoints.push({
      weakPoint: "No system turning reviews into content",
      impact: "Strong reviews should seed social posts and AI citations, not sit idle on your profile.",
      fix: "We mine your reviews for themes and turn them into monthly posts + AI-ready local articles.",
      tier: "Growth",
    });
  }

  weakPoints.push({
    weakPoint: "Not cited by ChatGPT, Perplexity or Google AI Overviews",
    impact: "AI search is now how customers pick local businesses — not being named means you're invisible there.",
    fix: "Our Powerhouse GEO program publishes 4 AI-ready articles/month, builds citations, and tracks competitors.",
    tier: "Powerhouse",
  });

  const headline =
    scores.overall >= 70
      ? `Strong local base at ${scores.overall}/100 — the biggest gap now is AI search.`
      : `Visibility at ${scores.overall}/100 — the three fixes below move the needle the fastest.`;

  const momentum =
    (place?.rating ?? 0) >= 4.3 && (place?.reviewCount ?? 0) >= 25
      ? `Your Google rating (${place?.rating?.toFixed(1)} across ${place?.reviewCount} reviews) is already pulling weight.`
      : "The Google listing exists — that's the foundation we build everything else on.";

  return {
    headline,
    momentum,
    weakPoints: weakPoints.slice(0, 3),
  };
}

export async function generateReportCopy(input: {
  businessName: string;
  place: PlaceResult | null;
  scores: Scores;
}): Promise<ReportCopy> {
  const fallback = fallbackCopy(input);

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return fallback;

  const model = process.env.OPENROUTER_MODEL || DEFAULT_MODEL;
  const prompt = buildPrompt(input);

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://breek-innovations.com",
        "X-Title": "Breek Visibility Report",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
        max_tokens: 900,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[report] openrouter failed", res.status, body.slice(0, 500));
      return fallback;
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) return fallback;

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      const match = content.match(/\{[\s\S]*\}/);
      if (!match) return fallback;
      try {
        parsed = JSON.parse(match[0]);
      } catch {
        return fallback;
      }
    }

    return normalizeCopy(parsed, fallback);
  } catch (err) {
    console.error("[report] openrouter exception", err);
    return fallback;
  }
}
