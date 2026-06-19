import { apiClient } from "@/lib/api/api-client";

export interface LoginPayload {
  email: string;
  password: string;
}

export async function login(payload: LoginPayload): Promise<void> {
  await apiClient.post<void, LoginPayload>("/auth/login", payload);
}
