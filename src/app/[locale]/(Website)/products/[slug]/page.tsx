import { ErrorBoundary } from "@/components/products/error-boundary"
import { ProductDetails } from "@/components/products/product-details"
import { ProductDetailsSkeleton } from "@/components/products/product-details-skeleton"
import { Suspense } from "react"

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params

  return (
    <div className="min-h-screen bg-background">
      <ErrorBoundary>
        <Suspense fallback={<ProductDetailsSkeleton />}>
          <ProductDetails slug={slug} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
