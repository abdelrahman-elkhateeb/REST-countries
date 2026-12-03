import { useLocation, useNavigate, useParams } from "react-router";
import { NotFoundError } from "../api/countries";
import BackButton from "../components/BackButton";
import CountryDetailView from "../components/CountryDetailView";
import { ErrorState, LoadingState } from "../components/StatusMessage";
import { useCountry } from "../hooks/useCountry";
import { useCountries } from "../hooks/useCountries";

export default function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { data, isPending, isError, error, refetch } = useCountry(code);
  const { data: countries } = useCountries();
  const location = useLocation();

  // Go back to where the user came from (keeps their search/filter in the URL).
  // If they opened this page directly (shared link), there's no in-app history → go home.
  function goBack() {
    if (location.key !== "default") navigate(-1);
    else navigate("/");
  }

  const back = <BackButton onClick={goBack} />;

  if (isPending) {
    return (
      <section>
        {back}
        <LoadingState />
      </section>
    );
  }

  if (isError) {
    return (
      <section>
        {back}
        {error instanceof NotFoundError ? (
          <ErrorState message={`We couldn't find a country with the code "${code}".`} />
        ) : (
          <ErrorState message={error.message} onRetry={() => refetch()} />
        )}
      </section>
    );
  }

  const borders = data.borderCodes.map((borderCode) => {
    const match = countries?.find((c) => c.code === borderCode);
    return { code: borderCode, name: match?.name ?? borderCode };
  });

  return (
    <section>
      {back}
      <CountryDetailView country={data} borders={borders} />
    </section>
  );
}
