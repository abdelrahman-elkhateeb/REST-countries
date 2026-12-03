import { useQuery } from "@tanstack/react-query";
import { fetchCountry } from "../api/countries";

export function useCountry(code: string | undefined) {
  return useQuery({
    queryKey: ["country", code],
    queryFn: ({ signal }) => fetchCountry(code!, signal),
    enabled: code !== undefined,
  });
}