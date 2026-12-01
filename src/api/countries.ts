import type { CountrySummary, RawCountry } from "../types/countryTypes";

const baseUrl = "https://api.restcountries.com/countries/v5";
const SUMMERY_FIELDS = "codes.alpha_3,names.common,flag.url_svg,population,region,capitals";

function toCountrySummary(raw: RawCountry): CountrySummary {
  const primary = raw.capitals.find(c => c.attributes.primary);

  return {
    code: raw.codes.alpha_3,
    name: raw.names.common,
    flagUrl: raw.flag.url_svg,
    population: raw.population,
    region: raw.region,
    capital: primary?.name ?? "N/A"
  }
}

export async function fetchCountry(code: string, signal?: AbortSignal): Promise<CountrySummary> {
  const url = new URL(`${baseUrl}/codes.alpha_3/${code}?response_fields=${SUMMERY_FIELDS}`);

  const res = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${import.meta.env.VITE_COUNTRIES_API_KEY}`,
      'Accept': 'application/json'
    },
    signal,
  });

  if (!res.ok) {
    throw new Error(`HTTP error! Status: ${res.status}`)
  }

  const json = await res.json();
  const raw = json.data["objects"][0];

  if (raw === undefined) throw new Error(`Country "${code}" not found`)

  return toCountrySummary(raw);
}

