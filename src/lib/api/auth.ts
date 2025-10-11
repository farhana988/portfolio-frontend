import { LoginFormValues } from "../validation/loginSchema";

export const loginUser = async (data: LoginFormValues) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return { ok: res.ok, result };
};

export const logoutUser = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  let result;
  try {
    result = await res.json();
  } catch {
    result = null;
  }

  return { ok: res.ok, result };
};
