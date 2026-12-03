import { sendReportEmail } from "./email";
import { generateReportCopy } from "./openrouter";
import { renderReportPDF } from "./pdf";
import { fetchPlaceDetails } from "./places";
import { computeScores } from "./scoring";
import type { LeadInput } from "./types";

function firstNameFrom(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts[0] ?? "there";
}

export async function generateAndSendReport(lead: LeadInput): Promise<void> {
  const label = `[report:${lead.email}]`;
  const startedAt = Date.now();
  try {
    const place = await fetchPlaceDetails({
      placeId: lead.placeId,
      q: lead.businessName,
    });

    const scores = computeScores(place);

    const copy = await generateReportCopy({
      businessName: lead.businessName,
      place,
      scores,
    });

    const pdfBuffer = await renderReportPDF({
      businessName: place?.name || lead.businessName,
      primaryType: place?.primaryType ?? "",
      address: place?.address ?? "",
      scores,
      copy,
      date: new Date(),
    });

    const sendResult = await sendReportEmail({
      to: lead.email,
      firstName: firstNameFrom(lead.name),
      businessName: place?.name || lead.businessName,
      scores,
      pdfBuffer,
    });

    if (!sendResult.ok) {
      console.error(label, "email send failed:", sendResult.error);
      return;
    }

    console.log(
      label,
      `done in ${Date.now() - startedAt}ms · overall ${scores.overall}/100`,
    );
  } catch (err) {
    console.error(label, "generation failed:", err);
  }
}
