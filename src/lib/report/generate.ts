import { estimateAudience } from "./audience";
import { fetchLocalAdults, zipFromPlace } from "./census";
import { sendReportEmail } from "./email";
import { fallbackReportCopy, generateReportCopy } from "./openrouter";
import { renderReportPDF, type ReportPDFData } from "./pdf";
import { fetchPlaceDetails } from "./places";
import { computeScores } from "./scoring";
import { buildSocialPresence, discoverSocialProfiles } from "./social";
import type {
  AudienceEstimate,
  LeadInput,
  PlaceResult,
  ReportCopy,
  ReportFacts,
  Scores,
  SocialPresence,
} from "./types";

function firstNameFrom(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts[0] || "there";
}

/** Runs one step; on any error logs it and carries on with the fallback. */
async function attempt<T>(
  label: string,
  step: string,
  run: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await run();
  } catch (err) {
    console.error(label, `${step} failed, continuing without it:`, err);
    return fallback;
  }
}

export type BuiltReport = {
  place: PlaceResult | null;
  social: SocialPresence;
  audience: AudienceEstimate;
  scores: Scores;
  facts: ReportFacts;
};

/**
 * Gathers everything the report is built from. Each lookup can fail on its
 * own without stopping the rest:
 *   business lookup fails -> report uses the name as typed, fewer signals
 *   website will not load -> platforms show "could not check"
 *   no Census key or ZIP  -> percentages only, no people counts
 */
export async function gatherReportFacts(
  lead: LeadInput,
  label = "[report]",
): Promise<BuiltReport> {
  const place = await attempt(
    label,
    "business lookup",
    () => fetchPlaceDetails({ placeId: lead.placeId, q: lead.businessName }),
    null,
  );

  const [social, localAdults] = await Promise.all([
    attempt(
      label,
      "social profile check",
      () =>
        discoverSocialProfiles({
          website: place?.website,
          typedHandle: lead.socialHandle,
        }),
      buildSocialPresence({
        websiteCheck: place?.website ? "failed" : "no-website",
      }),
    ),
    attempt(
      label,
      "local population lookup",
      () => fetchLocalAdults(zipFromPlace(place, lead.placeAddress)),
      null,
    ),
  ]);

  const audience = estimateAudience({
    social,
    postingFrequency: lead.postingFrequency,
    videoHabit: lead.videoHabit,
    localAdults,
  });

  const scores = computeScores({
    place,
    social,
    audience,
    postingFrequency: lead.postingFrequency,
    videoHabit: lead.videoHabit,
  });

  const facts: ReportFacts = {
    businessName: place?.name || lead.businessName,
    place,
    social,
    audience,
    scores,
    postingFrequency: lead.postingFrequency,
    videoHabit: lead.videoHabit,
  };

  return { place, social, audience, scores, facts };
}

export function pdfDataFor(
  built: BuiltReport,
  copy: ReportCopy,
  date: Date,
): ReportPDFData {
  return {
    businessName: built.facts.businessName,
    primaryType: built.place?.primaryType ?? "",
    address: built.place?.address ?? "",
    scores: built.scores,
    copy,
    audience: built.audience,
    social: built.social,
    date,
  };
}

export async function generateAndSendReport(lead: LeadInput): Promise<void> {
  const label = `[report:${lead.email}]`;
  const startedAt = Date.now();
  try {
    const built = await gatherReportFacts(lead, label);
    const fallbackCopy = fallbackReportCopy(built.facts);
    const copy = await attempt(
      label,
      "report copy",
      () => generateReportCopy(built.facts),
      fallbackCopy,
    );

    // If the PDF will not render with the written copy, try once more with
    // the plain fallback copy. If that fails too, the email goes without it.
    const date = new Date();
    let sentCopy = copy;
    let pdfBuffer: Buffer | null = await attempt(
      label,
      "PDF",
      () => renderReportPDF(pdfDataFor(built, copy, date)),
      null,
    );
    if (!pdfBuffer && copy !== fallbackCopy) {
      sentCopy = fallbackCopy;
      pdfBuffer = await attempt(
        label,
        "PDF (plain copy)",
        () => renderReportPDF(pdfDataFor(built, fallbackCopy, date)),
        null,
      );
    }

    const sendResult = await sendReportEmail({
      to: lead.email,
      firstName: firstNameFrom(lead.name),
      businessName: built.facts.businessName,
      scores: built.scores,
      audience: built.audience,
      copy: sentCopy,
      pdfBuffer,
    });

    if (!sendResult.ok) {
      console.error(label, "email send failed:", sendResult.error);
      return;
    }

    console.log(
      label,
      `done in ${Date.now() - startedAt}ms`,
      `| missing about ${built.audience.missingPct}%`,
      `| score ${built.scores.overall}/100`,
      `| website check: ${built.social.websiteCheck}`,
      pdfBuffer ? "" : "| sent WITHOUT pdf",
    );
  } catch (err) {
    console.error(label, "generation failed:", err);
  }
}
