import { useRouter } from "next/navigation";

import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { logoutUser } from "@/lib/api/auth";

export const useLogout = () => {
  const router = useRouter();

  const logout = async () => {
    try {
      const { ok, result } = await logoutUser();

      if (ok) {
        showSuccessToast("Logout Successful");
        router.push("/auth/login");
      } else {
        showErrorToast(
          "Logout Failed",
          result?.message || "Could not log you out. Please try again."
        );
      }
    } catch {
      showErrorToast("Something went wrong", "Please try again later.");
    }
  };

  return { logout };
};
