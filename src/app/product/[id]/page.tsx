import ProductDetailClient from "./ProductDetailClient";
import { PRODUCT_IDS } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCT_IDS.map((id) => ({ id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetailClient id={id} />;
}
