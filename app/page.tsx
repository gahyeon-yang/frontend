"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { setAccessToken } from "@/utils/tokenUtils";
import Hero from "@/components/Landing/Hero";
import Features from "@/components/Landing/Features";
import MapMarker from "@/components/Landing/MapMarker";
import userService from "@/services/userService";
import useAuthStore from "@/stores/useAuthStore";
const getUserInfo = async () => {
  const userData = await userService.getUserInfo();
  return userData;
};

const getProfileInfo = async () => {
  const profileData = await userService.getProfileInfo();
  return profileData;
};

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isHydrated, setIsHydrated] = useState(false);
  const [isRefreshed, setIsRefreshed] = useState(false);
  const { setLogin } = useAuthStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = searchParams.get("auth");
        if (accessToken) {
          setAccessToken(accessToken);

          const userInfo = await getUserInfo();
          const profileInfo = await getProfileInfo();

          setLogin(
            userInfo.nickName,
            userInfo.role as "DREAMER" | "MAKER",
            userInfo.coconut,
            userInfo.email,
            userInfo.phoneNumber,
            profileInfo.image,
          );
          setIsRefreshed(true);
          router.push("/");
        }
      } catch (error) {
        console.error("사용자 정보 가져오기 실패:", error);
      }
    };
    fetchData();
  }, [searchParams, setLogin, isRefreshed, router]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) return null;

  return (
    <>
      <style>
        {`
    @media (min-width: 200px) and (max-width: 2700px) {
      .main-container {
        padding: 0;
      }
    }
  `}
      </style>
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-color-gray-50 via-color-blue-100 to-color-blue-200">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/assets/Landing-img/img_07.jpg)" }}
        />
        <div className="container relative mx-auto px-4 py-12">
          <Hero />
          <Features />
          <MapMarker />
        </div>
      </main>
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
