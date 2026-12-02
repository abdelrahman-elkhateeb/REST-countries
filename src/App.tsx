import CountryGrid from "./components/CountryGrid";
import Layout from "./components/Layout";
import { LoadingState } from "./components/StatusMessage";
import { useCountries } from "./hooks/useCountries";

function App() {
  const { data, isPending, isError, error } = useCountries();

  if (isPending) return <Layout><LoadingState/></Layout>;
  

  return (

    <Layout isDark={false} onToggleTheme={() => { }}>
      <CountryGrid countries={data} />
    </Layout>
  )
}

export default App
