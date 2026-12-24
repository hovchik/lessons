import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { redirect } from "@/i18n/navigation";
import { AuthForm } from "@/components/site/auth-form";
import { accountsConfigured, getCurrentUser } from "@/server/user-auth";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "teacher" });
  return { title: t("signupTitle") };
}

/** A teacher's account together with the first class: its children and a parent's email for each. */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (await getCurrentUser()) redirect({ href: "/classes", locale });
  return (
    <div className="py-4 sm:py-10">
      <Suspense>
        <AuthForm mode="teacher" configured={accountsConfigured()} />
      </Suspense>
    </div>
  );
}
