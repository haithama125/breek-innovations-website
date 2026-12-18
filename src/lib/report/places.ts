import type { PlaceResult } from "./types";

type GoogleAddressComponent = {
  longText?: string;
  shortText?: string;
  types?: string[];
};

type GooglePlace = {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  addressComponents?: GoogleAddressComponent[];
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  nationalPhoneNumber?: string;
  primaryTypeDisplayName?: { text?: string };
  primaryType?: string;
  googleMapsUri?: string;
};

// addressComponents gives us the postal code and country without guessing
// from the formatted address. It sits in a lower billing tier than the
// rating and website fields already requested, so it adds no cost.
const FIELD_MASK = [
  "id",
  "displayName",
  "formattedAddress",
  "addressComponents",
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

const LOOKUP_TIMEOUT_MS = 8_000;

function componentOfType(
  place: GooglePlace,
  type: string,
): GoogleAddressComponent | undefined {
  return place.addressComponents?.find((c) => c.types?.includes(type));
}

function toPlaceResult(place: GooglePlace, fallbackName: string): PlaceResult {
  const postal = componentOfType(place, "postal_code");
  const country = componentOfType(place, "country");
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
    postalCode: postal?.longText ?? postal?.shortText ?? null,
    countryCode: country?.shortText ?? null,
  };
}

/** Looks the business up. Returns null on any failure; never throws. */
export async function fetchPlaceDetails(args: {
  placeId?: string;
  q?: string;
}): Promise<PlaceResult | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  const placeId = (args.placeId ?? "").trim();
  const query = (args.q ?? "").trim();

  try {
    if (placeId) {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          method: "GET",
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": DETAILS_MASK,
          },
          signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
        },
      );
      if (!res.ok) {
        console.error("[report] place details failed", res.status);
        return null;
      }
      const place = (await res.json()) as GooglePlace;
      return toPlaceResult(place, query);
    }

    if (query.length < 2) return null;

    const res = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": TEXT_SEARCH_MASK,
        },
        body: JSON.stringify({ textQuery: query, pageSize: 1 }),
        signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
      },
    );
    if (!res.ok) {
      console.error("[report] place search failed", res.status);
      return null;
    }
    const data = (await res.json()) as { places?: GooglePlace[] };
    const place = data.places?.[0];
    return place ? toPlaceResult(place, query) : null;
  } catch (err) {
    console.error("[report] place lookup failed", err);
    return null;
  }
}
