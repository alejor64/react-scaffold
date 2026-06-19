import { apiClient } from "@/lib/api/api-client";
import { buildUrl } from "@/lib/api/build-url";
import type { PaginatedResponse } from "@/lib/api/types";
import type { ExampleDto } from "@/features/example/utils/types";

export async function getExamples(params?: {
  page?: number;
  perPage?: number;
  search?: string;
}): Promise<PaginatedResponse<ExampleDto>> {
  return apiClient.getPaginated<ExampleDto>(buildUrl("/examples", params));
}
