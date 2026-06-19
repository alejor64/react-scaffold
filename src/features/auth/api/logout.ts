import { apiClient } from "@/lib/api/api-client";

export async function logout(): Promise<void> {
  await apiClient.post<void, Record<string, never>>("/auth/logout", {});
}
