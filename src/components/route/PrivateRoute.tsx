"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/utils/auth";

const PrivateRoute = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const router = useRouter();
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
    if (!isAuthenticated()) {
      router.push("/auth/login");
    }
  }, [router]);

  if (!isAuthenticated()) {
    return null;
  }
  if (!hasMounted) {
    return null;
  }
  return <>{children}</>;
};

export default PrivateRoute;
