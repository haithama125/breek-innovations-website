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

export async function POST(request: Request) {
  let body: { q?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const query = (body.q ?? "").trim();
  if (query.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Business name is too short" },
      { status: 400 },
    );
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: true, result: null, note: "lookup-disabled" });
  }

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": [
          "places.id",
          "places.displayName",
          "places.formattedAddress",
          "places.rating",
          "places.userRatingCount",
          "places.websiteUri",
          "places.nationalPhoneNumber",
          "places.primaryTypeDisplayName",
          "places.primaryType",
          "places.googleMapsUri",
        ].join(","),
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

    const result: PlaceResult = {
      id: place.id ?? "",
      name: place.displayName?.text ?? query,
      address: place.formattedAddress ?? "",
      rating: typeof place.rating === "number" ? place.rating : null,
      reviewCount:
        typeof place.userRatingCount === "number" ? place.userRatingCount : null,
      website: place.websiteUri ?? null,
      phone: place.nationalPhoneNumber ?? null,
      primaryType: place.primaryTypeDisplayName?.text ?? place.primaryType ?? null,
      mapsUrl: place.googleMapsUri ?? "",
    };

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    console.error("business-lookup exception", err);
    return NextResponse.json({ ok: true, result: null, note: "lookup-exception" });
  }
}
