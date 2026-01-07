import { apiFetch } from "@/app/lib/api";

export const getMe = async () => {
  return apiFetch("/auth-test/me");
};
