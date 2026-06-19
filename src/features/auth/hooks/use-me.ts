import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/features/auth/api/get-me";
import { AUTH_QUERY_KEYS } from "@/features/auth/utils/query-keys";

export function useMe() {
  return useQuery({
    queryKey: [AUTH_QUERY_KEYS.ME],
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
    meta: { suppressErrorToast: true },
  });
}
