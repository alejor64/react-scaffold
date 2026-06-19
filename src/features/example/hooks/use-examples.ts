import { useQuery } from "@tanstack/react-query";
import { getExamples } from "@/features/example/api/get-examples";
import { EXAMPLE_QUERY_KEYS } from "@/features/example/utils/query-keys";

export function useExamples(search?: string) {
  return useQuery({
    queryKey: [EXAMPLE_QUERY_KEYS.GET_EXAMPLES, search],
    queryFn: () => getExamples({ page: 1, perPage: 50, search }),
    select: (data) => data.items,
  });
}
