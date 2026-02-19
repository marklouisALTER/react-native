import axios from "axios";
import { useAuthStore } from "@/store/auth/authStore";

export const api = axios.create({
  baseURL: "https://your-api.com/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token; // ← get token outside React
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth(); // ← auto logout on 401
    }
    return Promise.reject(error);
  }
);