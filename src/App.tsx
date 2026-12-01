import { useEffect } from "react";
import { fetchAllCountries } from "./api/countries";

function App() {

  useEffect(() => {
    fetchAllCountries().then(c => console.log(c));
  }, []);

  return (
    <>
      <h1>hi</h1>
    </>
  )
}

export default App
