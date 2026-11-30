export type CountrySummary = {
  code: string;
  name: string;
  flagUrl: string;
  population: number;
  region: string;
  capital: string;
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