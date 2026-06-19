import { apiClient } from "@/lib/api/api-client";
import type { CreateExampleDto, ExampleDto } from "@/features/example/utils/types";

export async function createExample(data: CreateExampleDto): Promise<ExampleDto> {
  return apiClient.post<ExampleDto, CreateExampleDto>("/examples", data);
}
