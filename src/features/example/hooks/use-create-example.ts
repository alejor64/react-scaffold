import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExample } from "@/features/example/api/create-example";
import { EXAMPLE_QUERY_KEYS } from "@/features/example/utils/query-keys";

export function useCreateExample() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExample,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EXAMPLE_QUERY_KEYS.GET_EXAMPLES] });
    },
  });
}
