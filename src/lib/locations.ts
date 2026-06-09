// Central source of truth for city/state availability across Mera Mate.
// Used by the navbar LocationPicker, the home city band, and the
// /availability page that lists eligible mates per service.

import { SERVICES } from "@/lib/services-data";

export type City = {
  slug: string;
  name: string;
  state: string;          // 2-letter Indian state code
  stateName: string;
  mates: number;
  pincodes: number;
  liveNow: number;
  services: string[];     // service slugs available in this city
  areas: string[];        // popular suburbs / micro-markets
};

const ALL = SERVICES.map((s) => s.slug);

export const CITIES: City[] = [
  {
    slug: "delhi",
    name: "Delhi",
    state: "DL",
    stateName: "Delhi",
    mates: 980,
    pincodes: 268,
    liveNow: 71,
    services: ALL,
    areas: ["Saket", "Vasant Kunj", "Dwarka", "Greater Kailash", "Rohini", "Karol Bagh", "Lajpat Nagar"],
  },
  {
    slug: "noida",
    name: "Noida",
    state: "UP",
    stateName: "Uttar Pradesh",
    mates: 520,
    pincodes: 142,
    liveNow: 38,
    services: ALL,
    areas: ["Sector 18", "Sector 62", "Sector 137", "Sector 76", "Sector 50"],
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    state: "UP",
    stateName: "Uttar Pradesh",
    mates: 280,
    pincodes: 96,
    liveNow: 19,
    services: ALL,
    areas: ["Pari Chowk", "Alpha", "Beta", "Knowledge Park", "Greater Noida West"],
  },
  {
    slug: "gurgaon",
    name: "Gurgaon",
    state: "HR",
    stateName: "Haryana",
    mates: 640,
    pincodes: 168,
    liveNow: 46,
    services: ALL,
    areas: ["Cyber City", "Golf Course Road", "Sohna Road", "DLF Phase 1-5", "Sector 56", "MG Road"],
  },
];

export function getCity(slug: string | null | undefined): City | undefined {
  if (!slug) return undefined;
  return CITIES.find((c) => c.slug === slug);
}

export function isServiceAvailable(citySlug: string | null | undefined, serviceSlug: string): boolean {
  const city = getCity(citySlug);
  if (!city) return true; // no city selected = show everything
  return city.services.includes(serviceSlug);
}

// Deterministic "mates available" count for a city × service pair so the
// number stays stable between SSR and client (avoids hydration mismatch).
export function matesForService(citySlug: string, serviceSlug: string): number {
  const city = getCity(citySlug);
  if (!city || !city.services.includes(serviceSlug)) return 0;
  // Hash both slugs into a stable share between 6% and 22% of city total.
  let h = 0;
  for (const ch of citySlug + "::" + serviceSlug) h = (h * 31 + ch.charCodeAt(0)) | 0;
  const ratio = 0.06 + (Math.abs(h) % 17) / 100; // 0.06–0.22
  return Math.max(4, Math.round(city.mates * ratio));
}
