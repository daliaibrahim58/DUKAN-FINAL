// ------------------- offersApi.ts -------------------
import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { GetOfferResponse, GetOffersResponse } from "@/types/offer";

export const offersApi = baseApi.injectEndpoints({
  overrideExisting: false,

  endpoints: (builder) => ({
    getAllOffers: builder.query<SuccessResponse<GetOffersResponse>, void>({
      query: () => "/offers",

      providesTags: (result) =>
        result?.data?.offers
          ? [
              ...result.data.offers.map(({ _id }) => ({
                type: "Offers" as const,
                id: _id,
              })),
              { type: "Offers" as const, id: "LIST" },
            ]
          : [{ type: "Offers" as const, id: "LIST" }],
    }),

    getOfferById: builder.query<
      SuccessResponse<GetOfferResponse>,
      { offerId: string }
    >({
      query: ({ offerId }) => `/offers/${offerId}`,
      providesTags: (_, __, { offerId }) => [
        { type: "Offers" as const, id: offerId },
      ],
    }),
  }),
});

export const { useGetAllOffersQuery, useGetOfferByIdQuery } = offersApi;