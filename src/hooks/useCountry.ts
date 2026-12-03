import { useQuery } from "@tanstack/react-query";
import { fetchCountry, NotFoundError } from "../api/countries";

export function useCountry(code: string | undefined) {
  return useQuery({
    queryKey: ["country", code],
    queryFn: ({ signal }) => fetchCountry(code!, signal),
    enabled: code !== undefined,
    // Don't retry a country that doesn't exist; retry real failures up to 3 times.
    retry: (failureCount, error) =>
      !(error instanceof NotFoundError) && failureCount < 3,
  });
}