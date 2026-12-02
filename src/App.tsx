import { useState } from "react";
import CountryGrid from "./components/CountryGrid";
import Layout from "./components/Layout";
import { ErrorState, LoadingState } from "./components/StatusMessage";
import { useCountries } from "./hooks/useCountries";
import RegionSelect from "./components/RegionSelect";
import SearchInput from "./components/SearchInput";

function App() {
  const { data, isPending, isError, error, refetch } = useCountries();
  const isDark = false;
  const toggleTheme = () => { };

  const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

  const [region, setRegion] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  if (isPending) {
    return (
      <Layout isDark={isDark} onToggleTheme={toggleTheme}>
        <LoadingState />
      </Layout>
    );
  }

  if (isError) {
    return (
      <Layout isDark={isDark} onToggleTheme={toggleTheme}>
        <ErrorState message={error.message} onRetry={() => refetch()} />
      </Layout>
    );
  }


  const filteredCountries = data.
    filter(country => region === "" || country.region === region).
    filter(country => country.name.toLowerCase().includes(search));

  return (
    <Layout isDark={isDark} onToggleTheme={toggleTheme}>
      <div className="flex justify-between mb-10">
        <SearchInput value={search} onChange={(value) => { setSearch(value) }} />
        <RegionSelect regions={regions} value={region} onChange={(value) => setRegion(value)} />
      </div>
      <CountryGrid countries={filteredCountries} />
    </Layout>
  );
}


export default App
