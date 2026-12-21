import type { Metadata } from "next";
import { AdminRentalPricingPanel } from "@/components/admin/admin-rental-pricing-panel";

export const metadata: Metadata = { title: "Rental Pricing — Admin" };

export default function AdminRentalPricingPage() {
  return <AdminRentalPricingPanel />;
}
