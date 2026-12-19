import type { Metadata } from "next";
import SiteHeader from "@/app/site-header";
import RadioAdmin from "./radio-admin";

export const metadata: Metadata = {
  title: "音乐电台管理 | 毒某人Poison",
  robots: { index: false, follow: false },
};

export default function RadioAdminPage() {
  return (
    <div className="site-shell">
      <SiteHeader back={{ href: "/#radio", label: "返回私藏电波" }} />
      <RadioAdmin />
    </div>
  );
}
