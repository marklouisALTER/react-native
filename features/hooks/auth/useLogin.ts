import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { authService } from "@/services/auth/authServices";
import { useAuthStore } from "@/store/auth/authStore";
import { validate } from "@/features/utils/validate-login";

export function useLogin() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      router.replace("/(main)"); // redirect after login
    },
    onError: (err: any) => {
      console.error("Login failed:", err?.response?.data?.message);
    },
  });

  function handleLogin() {
    if (!validate(email, password, setErrors)) return;
    mutate({ email, password });
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoading: isPending,
    isError,
    error,
    errors,
    setErrors,
    handleLogin,
  };
}