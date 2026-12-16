import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-sc";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/cyrillic-500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "毒某人Poison — Personal Archive",
  description:
    "记录计算机视觉、系统与网页设计实验的个人档案。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

