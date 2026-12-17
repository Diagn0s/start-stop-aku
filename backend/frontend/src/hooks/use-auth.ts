"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { clearTokens, getAccessToken, setTokens } from "@/lib/auth";
import type { AdminUser, AuthResponse } from "@/lib/types";

export function useCurrentUser() {
  return useQuery<AdminUser>({
    queryKey: ["auth", "me"],
    queryFn: () => api.get<AdminUser>("/api/auth/me"),
    enabled: Boolean(getAccessToken()),
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { email: string; password: string }) =>
      api.post<AuthResponse>("/api/auth/login", input, { auth: false }),
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken);
      queryClient.setQueryData(["auth", "me"], data.user);
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (input: { currentPassword: string; newPassword: string }) =>
      api.post("/api/auth/change-password", input),
  });
}

export function logout() {
  clearTokens();
  window.location.href = "/login";
}
