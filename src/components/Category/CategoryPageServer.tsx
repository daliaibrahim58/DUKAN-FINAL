import { ICategory } from "@/types/category";
import { CustomBreadcrumb } from "../breadCrump";
import { CategoryCards } from "./CategoryCards";
import { CategorySidebar } from "./CategorySidebar";
import { CategoryProductsSection } from "./CategoryProductsSection";
import { CategoryStructuredData } from "./CategoryStructuredData";

interface Props {
  category: ICategory;
  locale: string;
  allCategories: ICategory[];
  breadcrumbItems: Array<{ label: string; href?: string }>;
  initialProducts: any;
}

export function CategoryPageServer({
  category,
  locale,
  allCategories,
  breadcrumbItems,
  initialProducts,
}: Props) {
  const childCategories = category.children || [];

  return (
    <>
      <CategoryStructuredData category={category} locale={locale} />

      <div dir={locale === "ar" ? "rtl" : "ltr"}>
        <CustomBreadcrumb items={breadcrumbItems} />

        <div className="container mx-auto flex gap-6 mt-6">
          <aside className="w-80 hidden lg:block">
            <CategorySidebar
              categories={allCategories}
              locale={locale}
              currentCategoryId={category._id}
            />
          </aside>

          <main className="flex-1">
            {childCategories.length > 0 && (
              <CategoryCards categories={childCategories} locale={locale} />
            )}

            <CategoryProductsSection
              category={category}
              locale={locale}
              initialProducts={initialProducts}
            />
          </main>
        </div>
      </div>
    </>
  );
}
