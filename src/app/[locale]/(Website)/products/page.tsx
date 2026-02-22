// app/products/page.tsx

import ProductsClient from "@/components/productClient/ProductClient";

export const metadata = {
  title: "Products",
  description: "Browse our collection of products",
};

export default function ProductsPage() {
  return <ProductsClient />;
}
