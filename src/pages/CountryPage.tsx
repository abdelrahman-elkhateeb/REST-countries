import { useNavigate, useParams } from "react-router";
import BackButton from "../components/BackButton";
// import CountryDetailView from "../components/CountryDetailView";
// import { LoadingState, ErrorState } from "../components/StatusMessage";

export default function CountryPage() {
  const { code } = useParams();

  // TODO (your logic):
  // 1. Back button: what should onClick do? (useNavigate)
  const navigate = useNavigate();

  // 3. Early returns: pending → <LoadingState />, error → <ErrorState ... />
  //    (not found: no retry button!)
  // 4. Turn border CODES into { code, name } using the cached country list
  // 5. Render <CountryDetailView {...} />

  return (
    <section>
      <BackButton onClick={() => { navigate("/") }} />
      <p className="text-sm font-light">Country code: {code}</p>
    </section>
  );
}
