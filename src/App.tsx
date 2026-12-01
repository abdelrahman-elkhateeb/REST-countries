import { useEffect } from "react";
import { fetchAllCountries } from "./api/countries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();
function App() {

  useEffect(() => {
    fetchAllCountries().then(c => console.log(c));
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools />
      <h1>hi</h1>
    </QueryClientProvider>
  )
}

export default App
