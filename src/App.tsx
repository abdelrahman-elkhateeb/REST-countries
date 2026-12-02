import CountryGrid from "./components/CountryGrid";
import Layout from "./components/Layout";
import { ErrorState, LoadingState } from "./components/StatusMessage";
import { useCountries } from "./hooks/useCountries";

function App() {
  const { data, isPending, isError, error, refetch } = useCountries();
  const isDark = false;
  const toggleTheme = () => { };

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

  return (
    <Layout isDark={isDark} onToggleTheme={toggleTheme}>
      <CountryGrid countries={data} />
    </Layout>
  );
}


export default App
