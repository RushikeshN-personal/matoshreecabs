import type { Metadata } from "next";
import { DriverHistoryPanel } from "@/components/driver/driver-history-panel";

export const metadata: Metadata = { title: "Trip History — Driver" };

export default function DriverHistoryPage() {
  return <DriverHistoryPanel />;
}
