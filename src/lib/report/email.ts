import { Resend } from "resend";
import { CONTACT_EMAIL } from "../config";
import { serviceById } from "../services";
import { REPORT_NAME, SITE_NAME, SITE_URL } from "../site";
import { confidenceNote } from "./audience";
import type { AudienceEstimate, ReportCopy, Scores } from "./types";

const DEFAULT_FROM = "Breek <reports@breek-innovations.com>";

export type ReportEmailInput = {
  to: string;
  firstName: string;
  businessName: string;
  scores: Scores;
  audience: AudienceEstimate;
  copy: ReportCopy;
  /** Null when the PDF could not be made. The email still goes out. */
  pdfBuffer: Buffer | null;
};

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function oneLine(input: string): string {
  return input.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

function peopleSentence(audience: AudienceEstimate): string {
  if (!audience.people) return "";
  const { zip, adultsOnSocial, peopleMissed } = audience.people;
  return `About ${adultsOnSocial.toLocaleString("en-US")} adults in your ZIP code (${zip}) use Instagram, Facebook, TikTok or YouTube, and your content is probably not reaching about ${peopleMissed.toLocaleString("en-US")} of them.`;
}

export function reportEmailSubject(audience: AudienceEstimate): string {
  return `Your ${REPORT_NAME}: you may be missing about ${audience.missingPct}% of your local audience`;
}

const siteHost = SITE_URL.replace(/^https?:\/\//, "");

export function buildEmailText(input: ReportEmailInput): string {
  const first = oneLine(input.firstName) || "there";
  const name = oneLine(input.businessName);
  const { audience, scores, copy } = input;
  const people = peopleSentence(audience);
  const caveat = confidenceNote(audience);

  const lines = [
    `Hi ${first},`,
    "",
    `Your ${REPORT_NAME} for ${name} is ready.`,
    "",
    `You may be missing about ${audience.missingPct}% of your local audience on social.`,
    ...(people ? [people] : []),
    "",
    `Social visibility score: ${scores.grade}, ${scores.overall} out of 100.`,
    "",
    "The 3 fixes we would make first:",
    ...copy.weakPoints.map(
      (w, i) => `${i + 1}. ${w.weakPoint} (${serviceById(w.service).name})`,
    ),
    "",
    input.pdfBuffer
      ? "The attached one-page PDF has the full breakdown: your score, where we found you, what is already working, and each fix."
      : "We could not attach the PDF this time. Reply to this email and we will send it over.",
    "",
    "How to read the number: it is an estimate based on which platforms we found you on, how often you told us you post, and whether you post short-form video. We did not look inside your accounts.",
    ...(caveat ? [caveat] : []),
    "",
    "Reply to this email if you would like us to walk you through it. No pitch, no pressure.",
    "",
    SITE_NAME,
    CONTACT_EMAIL,
    "",
    `You received this because you requested a free ${REPORT_NAME} at ${siteHost}.`,
  ];
  return lines.join("\n");
}

export function buildEmailHtml(input: ReportEmailInput): string {
  const first = escapeHtml(oneLine(input.firstName) || "there");
  const name = escapeHtml(oneLine(input.businessName));
  const { audience, scores, copy } = input;
  const people = peopleSentence(audience);
  const caveat = confidenceNote(audience);

  const fixes = copy.weakPoints
    .map(
      (w, i) => `
                  <tr>
                    <td valign="top" style="padding:0 10px 8px 0;font-size:14px;font-weight:700;color:#2E6B47;">0${i + 1}</td>
                    <td valign="top" style="padding:0 0 8px;font-size:14px;line-height:1.45;color:#13201A;">
                      ${escapeHtml(w.weakPoint)}
                      <span style="color:#6B776F;">(${escapeHtml(serviceById(w.service).name)})</span>
                    </td>
                  </tr>`,
    )
    .join("");

  const attachmentLine = input.pdfBuffer
    ? "The attached one-page PDF has the full breakdown: your score, where we found you, what is already working, and each fix."
    : "We could not attach the PDF this time. Reply to this email and we will send it over.";

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#F5F6F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;color:#13201A;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      You may be missing about ${audience.missingPct}% of your local audience on social. Your one-page report is attached.
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F0;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #DCE3DA;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 16px;">
                <div style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#13201A;">breek</div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 4px;">
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 14px;">
                  Hi ${first}, your ${escapeHtml(REPORT_NAME)} for <strong style="color:#13201A;">${name}</strong> is ready.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#123222;border-radius:12px;">
                  <tr>
                    <td style="padding:22px 24px;">
                      <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;color:#9FD0AE;">YOUR LOCAL AUDIENCE, ESTIMATED</div>
                      <h1 style="font-size:22px;line-height:1.25;letter-spacing:-0.02em;color:#F0F4EF;margin:8px 0 0;">
                        You may be missing about ${audience.missingPct}% of your local audience on social.
                      </h1>
                      ${people ? `<p style="font-size:14px;line-height:1.5;color:#C7D9CC;margin:10px 0 0;">${escapeHtml(people)}</p>` : ""}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 32px 4px;">
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 14px;">
                  Social visibility score:
                  <strong style="color:#2E6B47;">${escapeHtml(scores.grade)}, ${scores.overall} out of 100</strong>
                </p>
                <p style="font-size:15px;line-height:1.55;color:#13201A;font-weight:700;margin:0 0 8px;">
                  The 3 fixes we would make first
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;">${fixes}
                </table>
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 14px;">
                  ${attachmentLine}
                </p>
                <p style="font-size:13px;line-height:1.55;color:#6B776F;margin:0 0 14px;">
                  How to read the number: it is an estimate based on which platforms we found you on, how often you told us you post, and whether you post short-form video. We did not look inside your accounts.${caveat ? ` ${escapeHtml(caveat)}` : ""}
                </p>
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 18px;">
                  Reply to this email if you would like us to walk you through it. No pitch, no pressure.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 32px 28px;border-top:1px solid #DCE3DA;">
                <p style="font-size:13px;color:#6B776F;line-height:1.55;margin:0;">
                  ${escapeHtml(SITE_NAME)}<br>
                  <a href="mailto:${CONTACT_EMAIL}" style="color:#2E6B47;text-decoration:none;">${CONTACT_EMAIL}</a>
                </p>
              </td>
            </tr>
          </table>
          <p style="font-size:11px;color:#6B776F;margin:14px 0 0;">
            You received this because you requested a free ${escapeHtml(REPORT_NAME)} at ${siteHost}.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Sends the report. Returns { ok: false } instead of throwing. */
export async function sendReportEmail(
  input: ReportEmailInput,
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY not set" };
  }

  const from = process.env.REPORT_FROM_EMAIL || DEFAULT_FROM;
  const resend = new Resend(apiKey);

  const filename = `social-visibility-report-${slugify(input.businessName) || "breek"}.pdf`;

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [input.to],
      subject: reportEmailSubject(input.audience),
      html: buildEmailHtml(input),
      text: buildEmailText(input),
      attachments: input.pdfBuffer
        ? [{ filename, content: input.pdfBuffer }]
        : undefined,
    });

    if (error) {
      return { ok: false, error: error.message || String(error) };
    }
    console.log("[report] email sent", data?.id);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
