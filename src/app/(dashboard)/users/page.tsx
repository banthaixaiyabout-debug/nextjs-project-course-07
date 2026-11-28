import type { Metadata } from "next";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Users" };

// TODO: fetch data from https://fakestoreapi.com/users
export default function UsersPage() {
  return (
    <>
      <PageHeader page="users" />
      <EmptyState />
    </>
  );
}
