import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMe } from "@/features/auth/hooks/use-me";
import { login as loginRequest } from "@/features/auth/api/login";
import { logout as logoutRequest } from "@/features/auth/api/logout";
import { AUTH_QUERY_KEYS } from "@/features/auth/utils/query-keys";

export function useAuth() {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useMe();

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [AUTH_QUERY_KEYS.ME] });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      queryClient.clear();
    },
  });

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login: (email: string, password: string) => loginMutation.mutateAsync({ email, password }),
    logout: () => logoutMutation.mutateAsync(),
    loginPending: loginMutation.isPending,
  };
}
