import { Link } from "react-router";

// The shape this view needs to DISPLAY.
// Your job: design your own `CountryDetail` type + converter so you can pass these in.
// Everything here is already "clean" (strings / numbers / string[]), no raw API shapes.
export type CountryDetailViewProps = {
  name: string;
  nativeName: string;
  flagUrl: string;
  population: number;
  region: string;
  subregion: string;
  capital: string;
  tlds: string[];
  currencies: string[];
  languages: string[];
  borders: { code: string; name: string }[]; // you turn border CODES into names
};

export default function CountryDetailView(props: CountryDetailViewProps) {
  const {
    name, nativeName, flagUrl, population, region, subregion,
    capital, tlds, currencies, languages, borders,
  } = props;

  return (
    <article className="grid items-center gap-11 lg:grid-cols-2 lg:gap-28">
      <img
        src={flagUrl}
        alt={`Flag of ${name}`}
        className="aspect-[7/5] w-full object-cover shadow-md"
      />

      <div>
        <h2 className="mb-6 text-2xl font-extrabold sm:text-3xl">{name}</h2>

        <div className="grid gap-8 text-sm sm:grid-cols-2 sm:text-base">
          <dl className="space-y-2">
            <Info label="Native Name" value={nativeName} />
            <Info label="Population" value={population.toLocaleString("en-US")} />
            <Info label="Region" value={region} />
            <Info label="Sub Region" value={subregion} />
            <Info label="Capital" value={capital} />
          </dl>
          <dl className="space-y-2">
            <Info label="Top Level Domain" value={tlds.join(", ")} />
            <Info label="Currencies" value={currencies.join(", ")} />
            <Info label="Languages" value={languages.join(", ")} />
          </dl>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-baseline">
          <h3 className="shrink-0 font-semibold">Border Countries:</h3>
          {borders.length === 0 ? (
            <p className="text-sm font-light">None</p>
          ) : (
            <ul className="flex flex-wrap gap-2.5">
              {borders.map((b) => (
                <li key={b.code}>
                  <Link
                    to={`/country/${b.code}`}
                    className="block min-w-24 rounded-sm bg-white px-4 py-1 text-center text-sm font-light shadow-[0_0_4px_rgba(0,0,0,0.1)] transition hover:shadow-md dark:bg-dark-el"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="inline font-semibold">{label}: </dt>
      <dd className="inline font-light">{value || "N/A"}</dd>
    </div>
  );
}
