import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import AdminApp from "./AdminApp";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  return <AdminApp signedIn={await isAdmin()} />;
}
