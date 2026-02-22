import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { HomeSection, HomeSectionsResponse, HomeSectionResponse } from "@/types/home-sections";

interface GetHomeSectionsParams {
  locale?: string;
}

const homeSectionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHomeSections: builder.query<SuccessResponse<HomeSectionsResponse>, GetHomeSectionsParams>({
      query: (params = {}) => ({
        url: "/home-sections",
        method: "GET",
        params: {
          locale: params.locale || 'en',
        }
      }),
      providesTags: ['HomeSections']
    }),
    
    getHomeSectionById: builder.query<SuccessResponse<HomeSectionResponse>, { id: string; locale?: string }>({
      query: ({ id, locale = 'en' }) => ({
        url: `/home-sections/${id}`,
        method: "GET",
        params: {
          locale
        }
      }),
      providesTags: (result, error, { id }) => [{ type: 'HomeSections', id }]
    }),
  }),
});

export const { 
  useGetHomeSectionsQuery,
  useGetHomeSectionByIdQuery
} = homeSectionsApi;
