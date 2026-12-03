export type CountrySummary = {
  code: string;
  name: string;
  flagUrl: string;
  population: number;
  region: string;
  capital: string;
};

export type CountryDetail = CountrySummary & {
  nativeName: string;
  subregion: string;
  tlds: string[];
  currencies: string[];
  languages: string[];
  borderCodes: string[];
};

export type RawCapital = {
  name: string;
  attributes: { primary: boolean };
};

export type RawCountry = {
  codes: { alpha_3: string };
  names: { common: string };
  flag: { url_svg: string };
  region: string;
  population: number;
  capitals: RawCapital[];
};

// Extra fields the API sends when we ask for the detail fields.
// `native` keys change per country ("ara", "nld"...), so it's a Record.
export type RawCountryDetail = RawCountry & {
  names: RawCountry["names"] & {
    native?: Record<string, { common: string; official: string }>;
  };
  subregion?: string;
  tlds?: string[];
  currencies?: { code: string; name: string; symbol: string }[];
  languages?: { name: string }[];
  borders?: string[];
};
