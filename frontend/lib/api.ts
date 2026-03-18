import axios from "axios";
import { clearToken, getToken } from "@/lib/auth";

export class ApiError extends Error {
  status?: number;
  details?: unknown;
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) clearToken();

    const e = new ApiError(
      err?.response?.data?.message ?? err?.message ?? "Request failed",
    );
    e.status = status;
    e.details = err?.response?.data;
    return Promise.reject(e);
  },
);

