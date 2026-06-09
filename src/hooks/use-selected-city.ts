import { useEffect, useState, useCallback } from "react";
import { CITIES, getCity, type City } from "@/lib/locations";

const STORAGE_KEY = "meramate.city";
const EVENT = "meramate:city-changed";

function readStored(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Patient-side selected city. SSR-safe: always returns null on the server
 * and the first client render, then re-syncs in an effect to avoid
 * hydration mismatches.
 */
export function useSelectedCity(): {
  citySlug: string | null;
  city: City | undefined;
  setCity: (slug: string | null) => void;
  cities: City[];
} {
  const [citySlug, setCitySlug] = useState<string | null>(null);

  useEffect(() => {
    setCitySlug(readStored());
    const onChange = () => setCitySlug(readStored());
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const setCity = useCallback((slug: string | null) => {
    try {
      if (slug) window.localStorage.setItem(STORAGE_KEY, slug);
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore quota / private mode */
    }
    setCitySlug(slug);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { citySlug, city: getCity(citySlug), setCity, cities: CITIES };
}
