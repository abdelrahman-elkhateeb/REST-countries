import { Route, Routes } from "react-router";
import CountryPage from "../pages/CountryPage";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/HomePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/country/:code" element={<CountryPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}