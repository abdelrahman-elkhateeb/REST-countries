import { useSearchParams } from "react-router";
import CountryGrid from "../components/CountryGrid";
import RegionSelect from "../components/RegionSelect";
import SearchInput from "../components/SearchInput";
import { EmptyState, ErrorState, LoadingState } from "../components/StatusMessage";
import { useCountries } from "../hooks/useCountries";

export default function HomePage() {
  const { data, isPending, isError, error, refetch } = useCountries();

  // Search + region live in the URL (/?q=egy&region=Africa),
  // so they survive a refresh, a shared link, and the Back button.
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const region = searchParams.get("region") ?? "";

  function updateParam(key: string, value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key); // keep the URL clean: no "?q=" when empty
        return next;
      },
      { replace: true }, // typing shouldn't add a history entry per letter
    );
  }

  if (isPending) return <LoadingState />;

  if (isError) {
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
  }

  // Derived from the data, so names always match the API exactly ("Americas", not "America")
  const regions = [...new Set(data.map((c) => c.region))].filter(Boolean).sort();

  const query = search.trim().toLowerCase();
  const filteredCountries = data
    .filter((country) => region === "" || country.region === region)
    .filter((country) => country.name.toLowerCase().includes(query));

  return (
    <>
      <div className="mb-8 flex flex-col gap-10 sm:mb-12 md:flex-row md:items-center md:justify-between">
        <SearchInput value={search} onChange={(value) => updateParam("q", value)} />
        <RegionSelect
          regions={regions}
          value={region}
          onChange={(value) => updateParam("region", value)}
        />
      </div>

      {filteredCountries.length === 0 ? (
        <EmptyState />
      ) : (
        <CountryGrid countries={filteredCountries} />
      )}
    </>
  );
}
