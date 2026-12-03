import { useState } from "react";
import CountryGrid from "../components/CountryGrid";
import RegionSelect from "../components/RegionSelect";
import SearchInput from "../components/SearchInput";
import { ErrorState, LoadingState } from "../components/StatusMessage";
import { useCountries } from "../hooks/useCountries";


export default function HomePage() {
  const { data, isPending, isError, error, refetch } = useCountries();


  const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

  const [region, setRegion] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  if (isPending) {
    return (
      <LoadingState />
    );
  }

  if (isError) {
    return (
      <ErrorState message={error.message} onRetry={() => refetch()} />
    );
  }


  const filteredCountries = data.
    filter(country => region === "" || country.region === region).
    filter(country => country.name.toLowerCase().includes(search));

  return (
    <>
      <div className="flex justify-between mb-10">
        <SearchInput value={search} onChange={(value) => { setSearch(value) }} />
        <RegionSelect regions={regions} value={region} onChange={(value) => setRegion(value)} />
      </div>
      <CountryGrid countries={filteredCountries} />
    </>
  );
}
