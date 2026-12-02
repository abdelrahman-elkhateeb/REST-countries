import type { CountrySummary } from "../types/countryTypes";
import CountryCard from "./CountryCard";

type CountryGridProps = {
  countries: CountrySummary[];
};

export default function CountryGrid({ countries }: CountryGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:px-0 lg:grid-cols-3 xl:grid-cols-4 xl:gap-16">
      {countries.map((country) => (
        <li key={country.code}>
          <CountryCard country={country} />
        </li>
      ))}
    </ul>
  );
}
