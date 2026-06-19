import { QueryCache, QueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "sonner";

import { AUTH_QUERY_KEYS } from "@/features/auth/utils/query-keys";

function getErrorMessage(error: Error): string {
  const axiosError = error as AxiosError<{ message?: string }>;
  return axiosError.response?.data?.message ?? error.message;
}

const queryCache = new QueryCache({
  onError: (error, query) => {
    if (!(error instanceof Error)) return;
    if (query.queryKey[0] === AUTH_QUERY_KEYS.ME) return;
    if (query.meta?.suppressErrorToast) return;
    toast.error(getErrorMessage(error));
  },
});

export const queryClient = new QueryClient({
  queryCache,
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
    mutations: { retry: 0 },
  },
});
