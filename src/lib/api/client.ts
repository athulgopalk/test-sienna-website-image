import axios, { AxiosRequestConfig } from "axios";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

const apiClient = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

const TOKEN_KEY = "pd_access_token";
let accessToken: string | null =
  typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;

export function setAccessToken(token: string | null) {
  accessToken = token;
  if (typeof window !== "undefined") {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }
}

export function getAccessToken() {
  return accessToken;
}

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      setAccessToken(null);
      if (
        typeof window !== "undefined" &&
        window.location.pathname.startsWith("/admin") &&
        window.location.pathname !== "/admin/login"
      ) {
        window.location.href = "/admin/login";
      }
    }
    const message = error.response?.data?.message || error.message || "Something went wrong";
    if (typeof window !== "undefined" && window.location.pathname !== "/admin/login") {
      toast.error(message);
    }
    return Promise.reject(error);
  }
);

export async function get<T>(url: string, params?: object): Promise<T> {
  const res = await apiClient.get(url, { params });
  return res.data;
}

export async function post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  const res = await apiClient.post(url, data, config);
  return res.data;
}

export async function put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  const res = await apiClient.put(url, data, config);
  return res.data;
}

export async function del<T>(url: string): Promise<T> {
  const res = await apiClient.delete(url);
  return res.data;
}

export async function authGet<T>(url: string, params?: object): Promise<T> {
  return get<T>(url, params);
}

export async function authPost<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return post<T>(url, data, config);
}

export async function authPut<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return put<T>(url, data, config);
}

export async function authDelete<T>(url: string): Promise<T> {
  return del<T>(url);
}

export default apiClient;
