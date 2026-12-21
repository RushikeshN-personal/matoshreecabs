import type { Metadata } from "next";
import { AdminContactPanel } from "@/components/admin/admin-contact-panel";

export const metadata: Metadata = { title: "Enquiries — Admin" };

export default function AdminContactPage() {
  return <AdminContactPanel />;
}
