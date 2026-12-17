import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildMetadata } from "@/lib/seo";
import { LpbLanding } from "./lpb-landing";

export const metadata = buildMetadata({
  title: "Lắp WiFi Viettel tại nhà từ 195.000đ/tháng",
  description:
    "Xem giá WiFi Viettel theo nội thành và ngoại thành. So sánh Internet, truyền hình, camera, WiFi 7 và gói doanh nghiệp.",
  path: "/lap-wifi-viettel",
  noIndex: true,
});

export default function LapWifiViettelPage() {
  const html = readFileSync(
    join(process.cwd(), "src/app/(user)/lap-wifi-viettel/lpb-body.html"),
    "utf8"
  );

  return <LpbLanding html={html} />;
}
