import "@/styles/globals.css";
import type { Metadata } from "next";
import NavBar from "@/components/Gnb/NavBar";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "니가가라하와이 - 당신의 특별한 여행 메이트",
  description: "당신만의 특별한 여행을 만나보세요",
  keywords: "여행, 하와이, 여행플래너",
  authors: [{ name: "니가가라 하와이" }],
  openGraph: {
    type: "website",
    title: "니가가라 하와이",
    description: "당신만의 특별한 여행을 만나보세요",
    images: [
      "https://scontent-ssn1-1.cdninstagram.com/v/t51.29350-15/440535983_1166519591460822_7666710914928913519_n.jpg",
    ],
    url: "https://fs2-4-team2-go-for-me.vercel.app",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* Kakao SDK */}
        <script
          src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js"
          integrity="sha384-DKYJZ8NLiK8MN4/C5P2dtSmLQ4KwPaoqAfyA/DfmEc1VDxu4yyC7wy6K1Hs90nka"
          crossOrigin="anonymous"
          async
        />

        {/* Facebook SDK */}
        <script
          async
          defer
          crossOrigin="anonymous"
          src={`https://connect.facebook.net/ko_KR/sdk.js#xfbml=1&version=v18.0&appId=${process.env.NEXT_PUBLIC_FACEBOOK_APP_ID}`}
        />
      </head>
      <body>
        <Providers>
          <div className="sticky top-0 z-50">
            <NavBar />
          </div>
          <main className="main-container">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
