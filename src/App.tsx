import { useEffect } from "react";
import { fetchCountry } from "./api/countries";

function App() {

  useEffect(() => {
    fetchCountry("xyz").then(console.log).catch(console.error);
  }, []);

  return (
    <>
      <h1>hi</h1>
    </>
  )
}

export default App
