import axios, { type InternalAxiosRequestConfig } from "axios";

const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const axiosClient = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export function getApiErrorKey(error: unknown): string | undefined {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.errorKey as string | undefined;
  }
  return undefined;
}

type QueueEntry = { resolve: () => void; reject: (err: unknown) => void };
let isRefreshing = false;
let queue: QueueEntry[] = [];

function drainQueue(error: unknown) {
  for (const entry of queue) {
    if (error) entry.reject(error);
    else entry.resolve();
  }
  queue = [];
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    const shouldSkip =
      error.response?.status !== 401 ||
      original._retry ||
      original.url?.includes("/auth/refresh") ||
      original.url?.includes("/auth/login");

    if (shouldSkip) return Promise.reject(error);

    if (isRefreshing) {
      return new Promise<void>((resolve, reject) => {
        queue.push({ resolve, reject });
      }).then(() => axiosClient(original));
    }

    original._retry = true;
    isRefreshing = true;

    try {
      await axiosClient.post("/auth/refresh");
      drainQueue(null);
      return axiosClient(original);
    } catch (refreshError) {
      drainQueue(refreshError);
      const currentPath = window.location.pathname.replace(/\/$/, "");
      if (currentPath !== "/login") {
        window.location.href = "/login";
      }
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
