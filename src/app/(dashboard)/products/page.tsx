import type { Metadata } from "next";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Products" };

// TODO: fetch data from https://fakestoreapi.com/products
export default function ProductsPage() {
  return (
    <>
      <PageHeader page="products" />
      <EmptyState />
    </>
  );
}
