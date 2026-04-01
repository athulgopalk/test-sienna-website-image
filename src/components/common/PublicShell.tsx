"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import VisitorTracker from "@/components/common/VisitorTracker";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { Toaster } from "react-hot-toast";
import QueryProvider from "@/lib/query/provider";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <QueryProvider>{children}</QueryProvider>;
  }

  return (
    <QueryProvider>
      <I18nProvider>
        <VisitorTracker />
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </I18nProvider>
    </QueryProvider>
  );
}
