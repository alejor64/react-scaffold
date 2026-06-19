import { axiosClient } from "@/lib/api/axios-client";
import type { PaginatedResponse } from "@/lib/api/types";

export { getApiErrorKey } from "@/lib/api/axios-client";

export const apiClient = {
  async get<T>(url: string): Promise<T> {
    const res = await axiosClient.get<T>(url);
    return res.data;
  },

  async getPaginated<T>(url: string): Promise<PaginatedResponse<T>> {
    const res = await axiosClient.get<PaginatedResponse<T>>(url);
    return res.data;
  },

  async post<T, D>(url: string, data: D): Promise<T> {
    const res = await axiosClient.post<T>(url, data);
    return res.data;
  },

  async put<T, D>(url: string, data: D): Promise<T> {
    const res = await axiosClient.put<T>(url, data);
    return res.data;
  },

  async delete(url: string): Promise<void> {
    await axiosClient.delete(url);
  },
};
