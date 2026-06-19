import { apiClient } from "@/lib/api/api-client";
import type { AppRole } from "@/lib/config/app-roles";

export interface MeDto {
  id: string;
  name: string;
  lastName: string;
  email: string;
  roleName: AppRole;
  isActive: boolean;
}

export async function getMe(): Promise<MeDto> {
  return apiClient.get<MeDto>("/auth/me");
}
