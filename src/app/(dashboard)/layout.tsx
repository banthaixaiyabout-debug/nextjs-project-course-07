"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

// Layout for every page with the sidebar and header.
// Only users with a token can see these pages.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  // ກວດ token: ຖ້າບໍ່ມີ token ໃຫ້ໄປໜ້າ /login
  useEffect(() => {
    const token = localStorage.getItem("token");
    // is expired? generate by backend?  => API => true, false
    if (!token) router.replace("/login");

  }, [router]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 space-y-6 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
