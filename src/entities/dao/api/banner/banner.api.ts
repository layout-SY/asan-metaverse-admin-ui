import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type CreateDaoBannerRequestDto, type CreateDaoBannerResponseDto, type DeleteDaoBannerResponseDto, type GetDaoBannersResponseDto, type PatchDaoBannerRequestDto, type PathDaoBannerResponseDto } from "./banner.dto";

const RESOURCE = "/v1/dao";

export const createDaoBannerApi = (instance: AxiosInstance) => ({
  getDaoBanners: async () => {
    const resData: AxiosResponse<GetDaoBannersResponseDto> = await instance.get(`${RESOURCE}/banners`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  createDaoBanner: async (payload: CreateDaoBannerRequestDto) => {
    const resData: AxiosResponse<CreateDaoBannerResponseDto> = await instance.post(`${RESOURCE}/banners`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },

  patchDaoBanner: async (bannerId: number, payload: PatchDaoBannerRequestDto) => {
    const resData: AxiosResponse<PathDaoBannerResponseDto> = await instance.patch(`${RESOURCE}/banners/${bannerId}`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },

  deleteDaoBanner: async (bannerId: number) => {
    const resData: AxiosResponse<DeleteDaoBannerResponseDto> = await instance.delete(`${RESOURCE}/banners/${bannerId}`, { ...customConfig });

    const { data } = resData;
    return data;
  },
});
