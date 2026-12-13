import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { AuthHero } from "@/app/login/AuthHero";
import { ResetPasswordForm } from "./ResetPasswordForm";
import styles from "../login/page.module.css";

export const metadata: Metadata = {
  title: "Reset Password · Kingdom Culture Academy",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  const { email } = await searchParams;

  return (
    <div className={styles.page}>
      <AuthHero />
      <div className={styles.formSide}>
        <ResetPasswordForm email={typeof email === "string" ? email.slice(0, 254) : ""} />
      </div>
    </div>
  );
}
