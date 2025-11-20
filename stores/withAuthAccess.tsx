"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getAccessToken } from "../utils/tokenUtils";
import loading from "/assets/icon_loading.gif";
import Image from "next/image";
import useAuthStore from "./useAuthStore";

type AllowedRoles = "DREAMER" | "MAKER" | ("DREAMER" | "MAKER")[] | undefined;

const withAuthAccess = (WrappedComponent: React.ComponentType, allowedRoles?: AllowedRoles) => {
  const AuthComponent = (props: any) => {
    const router = useRouter();
    const pathname = usePathname();
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { role } = useAuthStore();

    useEffect(() => {
      if (typeof window === "undefined") return;

      const accessToken = getAccessToken();
      if (accessToken) {
        if (pathname === "/login" || pathname === "/signup") {
          router.push("/");
          return;
        }

        if (allowedRoles) {
          const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
          if (role !== "guest" && !roles.includes(role as "DREAMER" | "MAKER")) {
            router.push("/");
            return;
          }
        }

        setAccessToken(accessToken);
      } else {
        if (pathname !== "/login" && pathname !== "/signup") {
          router.push("/login");
        }
      }
      setIsLoading(false);
    }, [pathname, role, allowedRoles, router]);

    if (isLoading) {
      return (
        <div className="flex h-screen items-center justify-center">
          <Image src={loading} alt="로딩 중" />
        </div>
      );
    }

    if (!accessToken && !(pathname === "/login" || pathname === "/signup")) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
  return AuthComponent;
};

export default withAuthAccess;
