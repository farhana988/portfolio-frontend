import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api/auth";
import { LoginFormValues } from "@/lib/validation/loginSchema";
import { showErrorToast, showSuccessToast } from "@/lib/toast";

export const useLogin = () => {
  const router = useRouter();

  const login = async (data: LoginFormValues) => {
    try {
      const { ok, result } = await loginUser(data);

      if (ok) {
        localStorage.setItem("token", result.token);
        showSuccessToast(
          "Login Successful",
          `Welcome back, ${result.name || "user"}!`
        );
        router.push("/dashboard");
      } else {
        showErrorToast(
          "Login Failed",
          result.message || "Invalid email or password."
        );
      }
    } catch {
      showErrorToast("Something went wrong", "Please try again later.");
    }
  };

  return { login };
};
