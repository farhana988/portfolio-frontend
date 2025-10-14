import { LoginFormValues } from "../validation/loginSchema";

export const loginUser = async (data: LoginFormValues) => {
  const res = await fetch(`/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return { ok: res.ok, result };
};

export const logoutUser = async () => {
  const res = await fetch(`/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  const result = await res.json();

  return { ok: res.ok, result };
};
