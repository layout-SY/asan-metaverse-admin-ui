import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type TableApiResponseDto } from "~/shared/api/common/dto";
import { type GetDaoLogsHistoryListItemDto, type GetDaoLogsHistoryQueryDto } from "./logs.dto";

const RESOURCE = "/v1/dao";

export const createDaoLogsApi = (instance: AxiosInstance) => ({
  getDaoLogsHistory: async (params: GetDaoLogsHistoryQueryDto) => {
    const resData: AxiosResponse<TableApiResponseDto<GetDaoLogsHistoryListItemDto, "PUT" | "POST" | "PATCH" | "DELETE">> = await instance.get(
      `${RESOURCE}/audit`,
      { params, ...customConfig },
    );

    const { data } = resData;
    return data;
  },
});
