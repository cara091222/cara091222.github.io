import type { Metadata } from "next";
import { notoSansTC } from "@/styles/fonts";
import "@/styles/main.scss";
import { Header } from "@/components";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "我的作品集",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant-TW" className={notoSansTC.variable}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}