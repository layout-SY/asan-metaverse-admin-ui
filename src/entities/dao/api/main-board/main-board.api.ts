import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type CreateMainBoardPublishDaoResponseDto, type DeleteDaoMainBoardPublishResponseDto } from "./main-board.dto";

const RESOURCE = "/v1/dao";

export const createDaoMainBoardApi = (instance: AxiosInstance) => ({
  getDaoMainBoardPublish: async (proposalId: number) => {
    const resData: AxiosResponse<CreateMainBoardPublishDaoResponseDto> = await instance.get(`${RESOURCE}/main-board/${proposalId}/publish`, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },

  deleteDaoMainBoardPublish: async (proposalId: number) => {
    const resData: AxiosResponse<DeleteDaoMainBoardPublishResponseDto> = await instance.delete(`${RESOURCE}/main-board/${proposalId}/publish`, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },
});
