import { LoginFormValues } from "../validation/loginSchema";

export const loginUser = async (data: LoginFormValues) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return { ok: res.ok, result };
};
