import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type GetDaoPolicyResponseDto, type PatchDaoPolicyRequestDto, type PatchDaoPolicyResponseDto, type RestartDaoJobsSettleResponseDto } from "./policy.dto";

const RESOURCE = "/v1/dao";

export const createDaoPolicyApi = (instance: AxiosInstance) => ({
  getDaoPolicy: async () => {
    const resData: AxiosResponse<GetDaoPolicyResponseDto> = await instance.get(`${RESOURCE}/policy`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  patchDaoPolicy: async (payload: PatchDaoPolicyRequestDto) => {
    const resData: AxiosResponse<PatchDaoPolicyResponseDto> = await instance.patch(`${RESOURCE}/policy`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },

  restartDaoJobsSettle: async (proposalId: number) => {
    const resData: AxiosResponse<RestartDaoJobsSettleResponseDto> = await instance.post(`${RESOURCE}/jobs/settle/${proposalId}`, { ...customConfig });

    const { data } = resData;
    return data;
  },
});
