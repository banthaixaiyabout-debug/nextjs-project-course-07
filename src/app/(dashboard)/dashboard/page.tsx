import type { Metadata } from "next";
import { StatCards } from "@/components/dashboard/stat-cards";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader page="dashboard" />
      <StatCards />
    </>
  );
}
