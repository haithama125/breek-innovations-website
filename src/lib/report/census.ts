// Optional: how many adults live in the business's ZIP code.
//
// Source: U.S. Census Bureau, American Community Survey 5-year Data Profile,
// variable DP05_0021E ("Total population, 18 years and over"), geography
// "zip code tabulation area". See SOURCES.localAdults in audience.ts.
//
// Runs only when CENSUS_API_KEY is set. Requests without a key are redirected
// to a "missing key" web page, so without one we do not call the API at all
// and the report simply shows percentages with no people counts.

import type { PlaceResult } from "./types";

/**
 * Newest ACS 5-year vintage on the API when this was written (2020-2024,
 * released January 29, 2026). The next one, 2021-2025, was not yet available.
 * To move up: change this, and update SOURCES.localAdults and the
 * "2020-2024" wording in audience.ts.
 */
const ACS_YEAR = 2024;
const CENSUS_TIMEOUT_MS = 5_000;

export type LocalAdults = { zip: string; adults: number };

const US_ZIP = /^\d{5}$/;
// "..., Washington, DC 20001, USA" or "..., Austin, TX 78701-1234".
const ZIP_IN_US_ADDRESS =
  /\b[A-Z]{2}\s+(\d{5})(?:-\d{4})?(?:\s*,\s*(?:USA|US|United States(?: of America)?))?\s*$/;

/**
 * Reads a U.S. ZIP code from the lookup result, or from an address string as
 * a fallback. Returns null for anything that is not clearly a U.S. address.
 */
export function zipFromPlace(
  place: PlaceResult | null,
  fallbackAddress?: string,
): string | null {
  if (place) {
    const country = (place.countryCode ?? "").toUpperCase();
    if (country && country !== "US") return null;
    const postal = (place.postalCode ?? "").trim().slice(0, 5);
    if (country === "US" && US_ZIP.test(postal)) return postal;
  }
  for (const address of [place?.address, fallbackAddress]) {
    const match = (address ?? "").trim().match(ZIP_IN_US_ADDRESS);
    if (match) return match[1];
  }
  return null;
}

/**
 * Adults 18+ in a ZIP code. Returns null when there is no key, no ZIP, no
 * data for that ZIP, or any error. Never throws.
 */
export async function fetchLocalAdults(
  zip: string | null,
): Promise<LocalAdults | null> {
  const key = process.env.CENSUS_API_KEY;
  if (!key || !zip || !US_ZIP.test(zip)) return null;

  const url =
    `https://api.census.gov/data/${ACS_YEAR}/acs/acs5/profile` +
    `?get=NAME,DP05_0021E&for=zip%20code%20tabulation%20area:${zip}` +
    `&key=${encodeURIComponent(key)}`;

  try {
    const res = await fetch(url, {
      // A bad key answers with a redirect to an HTML page. Do not follow it.
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(CENSUS_TIMEOUT_MS),
    });
    // 204 means the ZIP has no tabulation area (PO-box-only ZIPs, for one).
    if (res.status !== 200) {
      console.warn("[report] census lookup returned", res.status);
      return null;
    }
    // Shape: [["NAME","DP05_0021E","zip code tabulation area"],["ZCTA5 20001","41234","20001"]]
    const rows = (await res.json()) as unknown;
    if (!Array.isArray(rows) || rows.length < 2) return null;
    const [header, row] = rows as [unknown, unknown];
    if (!Array.isArray(header) || !Array.isArray(row)) return null;
    const column = header.indexOf("DP05_0021E");
    if (column < 0) return null;
    const adults = Number(row[column]);
    // The API marks missing estimates with large negative numbers.
    if (!Number.isFinite(adults) || adults <= 0) return null;
    return { zip, adults };
  } catch (err) {
    // Never log the URL: it carries the API key.
    console.warn(
      "[report] census lookup failed:",
      err instanceof Error ? err.name : "unknown error",
    );
    return null;
  }
}
