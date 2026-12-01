import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Suggestion = {
  placeId: string;
  mainText: string;
  secondaryText: string;
  fullText: string;
};

type GoogleSuggestion = {
  placePrediction?: {
    placeId?: string;
    structuredFormat?: {
      mainText?: { text?: string };
      secondaryText?: { text?: string };
    };
    text?: { text?: string };
  };
};

export async function POST(request: Request) {
  let body: { input?: string; sessionToken?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const input = (body.input ?? "").trim();
  if (input.length < 2) {
    return NextResponse.json({ ok: true, suggestions: [] });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: true, suggestions: [], note: "autocomplete-disabled" });
  }

  try {
    const payload: Record<string, unknown> = {
      input,
      includedPrimaryTypes: [],
      languageCode: "en",
    };
    if (body.sessionToken) {
      payload.sessionToken = body.sessionToken;
    }

    const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error("places autocomplete failed", res.status, errorText);
      return NextResponse.json({ ok: true, suggestions: [], note: "autocomplete-failed" });
    }

    const data = (await res.json()) as { suggestions?: GoogleSuggestion[] };
    const suggestions: Suggestion[] = (data.suggestions ?? [])
      .map((s) => {
        const p = s.placePrediction;
        if (!p?.placeId) return null;
        return {
          placeId: p.placeId,
          mainText: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
          secondaryText: p.structuredFormat?.secondaryText?.text ?? "",
          fullText: p.text?.text ?? "",
        };
      })
      .filter((s): s is Suggestion => s !== null)
      .slice(0, 6);

    return NextResponse.json({ ok: true, suggestions });
  } catch (err) {
    console.error("places autocomplete exception", err);
    return NextResponse.json({ ok: true, suggestions: [], note: "autocomplete-exception" });
  }
}
