import { NextResponse } from "next/server";

export const runtime = "nodejs";

type PlaceResult = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  phone: string | null;
  primaryType: string | null;
  mapsUrl: string;
};

type GooglePlace = {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  nationalPhoneNumber?: string;
  primaryTypeDisplayName?: { text?: string };
  primaryType?: string;
  googleMapsUri?: string;
};

const FIELD_MASK = [
  "id",
  "displayName",
  "formattedAddress",
  "rating",
  "userRatingCount",
  "websiteUri",
  "nationalPhoneNumber",
  "primaryTypeDisplayName",
  "primaryType",
  "googleMapsUri",
];

const TEXT_SEARCH_MASK = FIELD_MASK.map((f) => `places.${f}`).join(",");
const DETAILS_MASK = FIELD_MASK.join(",");

function toPlaceResult(place: GooglePlace, fallbackName: string): PlaceResult {
  return {
    id: place.id ?? "",
    name: place.displayName?.text ?? fallbackName,
    address: place.formattedAddress ?? "",
    rating: typeof place.rating === "number" ? place.rating : null,
    reviewCount:
      typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    website: place.websiteUri ?? null,
    phone: place.nationalPhoneNumber ?? null,
    primaryType: place.primaryTypeDisplayName?.text ?? place.primaryType ?? null,
    mapsUrl: place.googleMapsUri ?? "",
  };
}

export async function POST(request: Request) {
  let body: { q?: string; placeId?: string; sessionToken?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const placeId = (body.placeId ?? "").trim();
  const query = (body.q ?? "").trim();

  if (!placeId && query.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Provide placeId or a business-name query of at least 2 characters" },
      { status: 400 },
    );
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: true, result: null, note: "lookup-disabled" });
  }

  try {
    if (placeId) {
      const url = new URL(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      );
      if (body.sessionToken) {
        url.searchParams.set("sessionToken", body.sessionToken);
      }
      const res = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": DETAILS_MASK,
        },
      });

      if (!res.ok) {
        const errorText = await res.text().catch(() => "");
        console.error("places details failed", res.status, errorText);
        return NextResponse.json({ ok: true, result: null, note: "lookup-failed" });
      }

      const place = (await res.json()) as GooglePlace;
      return NextResponse.json({ ok: true, result: toPlaceResult(place, query) });
    }

    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": TEXT_SEARCH_MASK,
      },
      body: JSON.stringify({ textQuery: query, pageSize: 1 }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error("places text search failed", res.status, errorText);
      return NextResponse.json({ ok: true, result: null, note: "lookup-failed" });
    }

    const data = (await res.json()) as { places?: GooglePlace[] };
    const place = data.places?.[0];

    if (!place) {
      return NextResponse.json({ ok: true, result: null, note: "not-found" });
    }

    return NextResponse.json({ ok: true, result: toPlaceResult(place, query) });
  } catch (err) {
    console.error("business-lookup exception", err);
    return NextResponse.json({ ok: true, result: null, note: "lookup-exception" });
  }
}
