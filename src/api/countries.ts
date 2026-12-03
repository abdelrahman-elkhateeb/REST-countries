import type { CountryDetail, CountrySummary, RawCountry, RawCountryDetail } from "../types/countryTypes";

// A special error type, so the UI can tell "doesn't exist" apart from "request failed".
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

const baseUrl = "https://api.restcountries.com/countries/v5";
const SUMMERY_FIELDS = "codes.alpha_3,names.common,flag.url_svg,population,region,capitals";
const DETAIL_FIELDS = `${SUMMERY_FIELDS},names.native,subregion,tlds,currencies,languages,borders`;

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

function toCountryDetail(raw: RawCountryDetail): CountryDetail {
  // native is { ara: { common: "مصر" } } and the key is unknown → take the first value
  const firstNative = Object.values(raw.names.native ?? {})[0];

  return {
    ...toCountrySummary(raw), // reuse: the 6 summary fields
    nativeName: firstNative?.common ?? raw.names.common,
    subregion: raw.subregion ?? "",
    tlds: raw.tlds ?? [],
    currencies: (raw.currencies ?? []).map(c => c.name),
    languages: (raw.languages ?? []).map(l => l.name),
    borderCodes: raw.borders ?? [],
  };
}

export async function fetchCountry(code: string, signal?: AbortSignal): Promise<CountryDetail> {
  const url = new URL(`${baseUrl}/codes.alpha_3/${code}?response_fields=${DETAIL_FIELDS}`);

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
  const raw: RawCountryDetail | undefined = json.data["objects"][0];

  if (raw === undefined) throw new NotFoundError(`Country "${code}" not found`);

  return toCountryDetail(raw);
}

export async function fetchAllCountries(signal?: AbortSignal): Promise<CountrySummary[]> {
  const limit = 100;
  let offset = 0;
  const data: CountrySummary[] = [];
  let more;

  do {
    const res = await fetch(`${baseUrl}?response_fields=${SUMMERY_FIELDS}&limit=${limit}&offset=${offset}`, {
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

    const meta = json.data["meta"];
    const rawCountries: RawCountry[] = json.data["objects"];

    const countries = rawCountries
      .filter(c => c.codes.alpha_3 !== "")
      .map(toCountrySummary);

    data.push(...countries);
    offset += limit;
    more = meta["more"];

  } while (more)

  return data;
}
