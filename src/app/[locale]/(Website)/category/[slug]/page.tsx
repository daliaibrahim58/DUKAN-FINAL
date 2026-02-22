import { CategoryPageServer } from "@/components/Category/CategoryPageServer";
import { categoryEndpoints } from "@/utils/api";
import { Metadata } from "next";
import { ICategory } from "@/types/category";
import { notFound } from "next/navigation";

// Explicit Props type
interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

function buildBreadcrumb(
  category: ICategory,
  allCategories: ICategory[]
): Array<{ label: string; href?: string }> {
  const breadcrumb: Array<{ label: string; href?: string }> = [];

  function findParents(catId: string | null) {
    if (!catId) return;
    const parent = allCategories.find((cat) => cat._id === catId);
    if (parent) {
      findParents(parent.parent);
      breadcrumb.push({
        label: parent.name,
        href: `/category/${parent.slug}`,
      });
    }
  }

  findParents(category.parent);
  breadcrumb.push({ label: category.name });
  return breadcrumb;
}

// ✅ Correctly type generateMetadata
export async function generateMetadata({
  params,
}: {
  params: Props["params"];
}): Promise<Metadata> {
  const { locale, slug } = await params;

  const res = await fetch(categoryEndpoints.getBySlug(slug), {
    headers: { "Accept-Language": locale },
  });

  if (!res.ok) return { title: "Category" };

  const { data } = await res.json();
  const category = data.category;

  return {
    title: `${category.name} - دكان عبدالعزيز`,
    description: category.description,
  };
}

// ✅ Page function
export default async function ProductCategoryPage({
  params,
}: {
  params: Props["params"];
}) {
  const { locale, slug } = await params;

  // 1️⃣ fetch category
  const categoryRes = await fetch(categoryEndpoints.getBySlug(slug), {
    cache: "no-store",
    headers: { "Accept-Language": locale },
  });

  if (!categoryRes.ok) return notFound();

  const categoryData = await categoryRes.json();
  const category: ICategory = categoryData.data.category;

  // 2️⃣ fetch hierarchy
  const hierarchyRes = await fetch(categoryEndpoints.getHierarchy(), {
    headers: { "Accept-Language": locale },
  });

  const hierarchyData = await hierarchyRes.json();
  const allCategories = hierarchyData.data.hierarchy;

  // 3️⃣ fetch INITIAL PRODUCTS
  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/product/with-variants?categoryId=${category._id}&page=1&limit=12&sortBy=featured&locale=${locale}`,
    { headers: { "Accept-Language": locale }, cache: "no-store" }
  );

  const initialProducts = await productsRes.json();

  const breadcrumbItems = buildBreadcrumb(category, allCategories);

  return (
    <CategoryPageServer
      category={category}
      locale={locale}
      allCategories={allCategories}
      breadcrumbItems={breadcrumbItems}
      initialProducts={initialProducts}
    />
  );
}
