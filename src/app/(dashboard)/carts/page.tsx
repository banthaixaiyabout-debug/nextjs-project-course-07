import type { Metadata } from "next";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Carts" };

// TODO: fetch data from https://fakestoreapi.com/carts
export default function CartsPage() {
  return (
    <>
      <PageHeader page="carts" />
      <EmptyState />
    </>
  );
}
