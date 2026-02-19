import { AuthResponse, LoginPayload } from "@/features/auth/types/auth.types";
import { api } from "../api";

export const authService = {
    login: async (payload: LoginPayload):Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>("/auth/login", payload);
        return response.data;
    },
    logout: async (): Promise<void> => {
        await api.post("/auth/logout");
    },
    me: async (): Promise<AuthResponse["user"]> => {
        const response = await api.get<AuthResponse["user"]>("/auth/me");
        return response.data;
    }
}