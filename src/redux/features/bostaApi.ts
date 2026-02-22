import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { Order } from "@/schemas/order";

export interface BostaCity {
  _id: string;
  name: string;
  nameAr: string;
  alias: string;
  hub: {
    _id: string;
    name: string;
  };
  code: string;
  sector: number;
  pickupAvailability: boolean;
  dropOffAvailability: boolean;
  showAsDropOffCity: boolean;
  showAsPickupCity: boolean;
}

export interface BostaZone {
  _id: string;
  name: string;
  nameAr: string;
  cityId?: string;
  pickupAvailability: boolean;
  dropOffAvailability: boolean;
}

export interface BostaDistrict {
  zoneId: string;
  zoneName: string;
  zoneOtherName: string;
  districtId: string;
  districtName: string;
  districtOtherName: string;
  pickupAvailability: boolean;
  dropOffAvailability: boolean;
}

export interface BostaCitiesResponse {
  status: boolean;
  message: string;
  data: {
    cities?: BostaCity[];
    list?: BostaCity[];
  };
}

export interface BostaZonesResponse {
  status: boolean;
  message: string;
  data: {
    zones: BostaZone[];
  };
}

export interface BostaDistrictsResponse {
  status: boolean;
  message: string;
  data: {
    districts?: BostaDistrict[];
    list?: BostaDistrict[];
  };
}

export interface BostaShippingFeesResponse {
  status: boolean;
  message: string;
  data: {
    tier: {
      _id: string;
      name: string;
      cost: number;
      [key: string]: any;
    };
    size: {
      _id: string;
      name: string;
      alias: string;
      rate: string;
      cost: number;
      multiplier: number;
    };
    transit: {
      _id: string;
      originSectorId: number;
      destinationSectorId: number;
      cost: number;
    };
    serviceType: {
      _id: string;
      name: string;
      rate: string;
      cost: number;
    };
    extraCodFee: {
      amount: number;
      percentage: number;
    };
    shippingFee: number;
    isBostaMaterialFee: boolean;
    bostaMaterialFee: {
      amount: number;
    };
    currency: string;
    vat: number;
    priceBeforeVat: number;
    priceAfterVat: number;
    sizeEffectCost: number;
    dropOffZoneFees: number;
    pickupZoneFees: number;
    [key: string]: any;
  };
}

export const bostaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBostaCities: builder.query<BostaCitiesResponse, void>({
      query: () => "/bosta/cities",
    }),
    getBostaCityById: builder.query<
      SuccessResponse<{ city: BostaCity }>,
      string
    >({
      query: (id) => `/bosta/cities/${id}`,
    }),
    getBostaZones: builder.query<BostaZonesResponse, string>({
      query: (cityId) => `/bosta/cities/${cityId}/zones`,
    }),
    getBostaDistricts: builder.query<BostaDistrictsResponse, string>({
      query: (cityId) => `/bosta/cities/${cityId}/districts`,
    }),
    calculateShippingFees: builder.mutation<BostaShippingFeesResponse, Order>({
      query: (data) => ({
        url: "/bosta/calculate-shipping-fees",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetBostaCitiesQuery,
  useGetBostaCityByIdQuery,
  useGetBostaZonesQuery,
  useGetBostaDistrictsQuery,
  useCalculateShippingFeesMutation,
} = bostaApi;

