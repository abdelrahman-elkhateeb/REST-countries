import { Link } from "react-router";
import type { CountrySummary } from "../types/countryTypes";

type CountryCardProps = {
  country: CountrySummary;
};

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <Link to={`/country/${country.code}`}>
      <article className="overflow-hidden rounded-md bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg dark:bg-dark-el">
        <img
          src={country.flagUrl}
          alt={`Flag of ${country.name}`}
          loading="lazy"
          className="aspect-[5/3] w-full object-cover"
        />
        <div className="px-6 pb-11 pt-6">
          <h2 className="mb-4 text-lg font-extrabold">{country.name}</h2>
          <dl className="space-y-1 text-sm">
            <Row label="Population" value={country.population.toLocaleString("en-US")} />
            <Row label="Region" value={country.region} />
            <Row label="Capital" value={country.capital} />
          </dl>
        </div>
      </article>
    </Link>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="inline font-semibold">{label}: </dt>
      <dd className="inline font-light">{value}</dd>
    </div>
  );
}
