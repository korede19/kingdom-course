import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getPendingAdminSession, getSessionAdmin } from "@/lib/admin-session";
import { AdminCodeForm } from "./AdminCodeForm";
import { AdminLoginForm } from "./AdminLoginForm";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Admin Login · Kingdom Culture Academy", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  const admin = await getSessionAdmin();
  if (admin) redirect("/admin");
  const pending = await getPendingAdminSession();

  return (
    <div className={styles.page}>
      {pending ? <AdminCodeForm /> : <AdminLoginForm />}
    </div>
  );
}
