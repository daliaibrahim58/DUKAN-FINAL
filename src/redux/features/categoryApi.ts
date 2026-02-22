import { ICategory } from "@/types/category";
import { baseApi, SuccessResponse } from "../app/baseApi";

interface GetProductsByCategoryParams {
  categoryId: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  locale?: string;
}

interface CategoryHierarchyResponse {
  hierarchy: ICategory[];
}

interface CategoryParentsResponse {
  categories: ICategory[];
}

interface CategoryChildrenResponse {
  categories: ICategory[];
}

interface CategoryBySlugResponse {
  category: ICategory;
}

const categoryApi = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        getAllCategories: builder.query<SuccessResponse<{categories:ICategory[]}>, void>({
            query: () => '/category',
            providesTags: ['Categories']
        }),
        
        getCategoryBySlug: builder.query<SuccessResponse<CategoryBySlugResponse>, string>({
            query: (slug: string) => `/category/slug/${slug}`,
            providesTags: (result, error, slug) => [{ type: 'Categories', id: slug }]
        }),
        
        getCategoryHierarchy: builder.query<SuccessResponse<CategoryHierarchyResponse>, void>({
            query: () => '/category/hierarchy',
            providesTags: ['Categories']
        }),
        
        getParentCategories: builder.query<SuccessResponse<CategoryParentsResponse>, void>({
            query: () => '/category/parents',
            providesTags: ['Categories']
        }),
        
        getCategoryChildren: builder.query<SuccessResponse<CategoryChildrenResponse>, string>({
            query: (parentId: string) => `/category/parent/${parentId}/children`,
            providesTags: (result, error, parentId) => [{ type: 'Categories', id: parentId }]
        }),
        
        getProductsByCategory: builder.query<SuccessResponse<{products:any[], totalPages:number, page:number, limit:number, total:number}>, GetProductsByCategoryParams>({
            query: (params) => ({
                url: '/product/with-variants',
                method: 'GET',
                params: {
                    categoryId: params.categoryId,
                    page: params.page || 1,
                    limit: params.limit || 12,
                    sortBy: params.sortBy || 'featured',
                    locale: params.locale || 'en'
                }
            }),
            providesTags: (result, error, params) => [
                { type: 'Products', id: params.categoryId }
            ]
        })
    }),
})

export const {
    useGetAllCategoriesQuery,
    useGetCategoryBySlugQuery,
    useGetCategoryHierarchyQuery,
    useGetParentCategoriesQuery,
    useGetCategoryChildrenQuery,
    useGetProductsByCategoryQuery
} = categoryApi;