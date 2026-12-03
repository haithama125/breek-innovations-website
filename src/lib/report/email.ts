import { Resend } from "resend";
import type { Scores } from "./types";

const DEFAULT_FROM = "Breek <reports@breek-innovations.com>";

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

function buildEmailHtml(input: {
  firstName: string;
  businessName: string;
  scores: Scores;
}): string {
  const first = escapeHtml(input.firstName || "there");
  const name = escapeHtml(input.businessName);
  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#F5F6F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;color:#13201A;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F0;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #DCE3DA;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 20px;">
                <div style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#13201A;">breek</div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 8px;">
                <h1 style="font-size:22px;line-height:1.22;letter-spacing:-0.02em;color:#13201A;margin:0 0 12px;">
                  Your visibility report is ready, ${first}.
                </h1>
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 14px;">
                  We ran <strong style="color:#13201A;">${name}</strong> against Google Search, Google Maps, and the AI tools customers now use to pick local businesses. The attached one-page PDF is your scored breakdown plus the three fixes we'd make first.
                </p>
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 14px;">
                  Your overall visibility score:
                  <strong style="color:#2E6B47;">${input.scores.grade} · ${input.scores.overall}/100</strong>
                </p>
                <p style="font-size:15px;line-height:1.55;color:#4D5A51;margin:0 0 16px;">
                  Reply to this email if you'd like a senior strategist to walk you through it and map the fastest path to revenue. No pitch, no pressure.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 32px 28px;border-top:1px solid #DCE3DA;">
                <p style="font-size:13px;color:#6B776F;line-height:1.55;margin:0;">
                  — Breek Innovations<br>
                  <a href="mailto:hello@breek-innovations.com" style="color:#2E6B47;text-decoration:none;">hello@breek-innovations.com</a>
                </p>
              </td>
            </tr>
          </table>
          <p style="font-size:11px;color:#9FB8A7;margin:14px 0 0;">
            You received this because you requested a free visibility report at breek-innovations.com.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendReportEmail(input: {
  to: string;
  firstName: string;
  businessName: string;
  scores: Scores;
  pdfBuffer: Buffer;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY not set" };
  }

  const from = process.env.REPORT_FROM_EMAIL || DEFAULT_FROM;
  const resend = new Resend(apiKey);

  const filename = `visibility-report-${slugify(input.businessName) || "breek"}.pdf`;

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [input.to],
      subject: `Your visibility report — ${input.businessName}`,
      html: buildEmailHtml(input),
      attachments: [
        {
          filename,
          content: input.pdfBuffer,
        },
      ],
    });

    if (error) {
      return { ok: false, error: error.message || String(error) };
    }
    console.log("[report] email sent", data?.id, "→", input.to);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
