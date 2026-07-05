import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type GetDaoReportsQueryDto, type GetDaoReportsResponseDto, type PatchDaoDiscussionReportRequestDto, type PatchDaoDiscussionReportResponseDto } from "./report.dto";

const RESOURCE = "/v1/dao";

export const createDaoReportApi = (instance: AxiosInstance) => ({
  getDaoDiscussionReports: async (params: GetDaoReportsQueryDto) => {
    const resData: AxiosResponse<GetDaoReportsResponseDto> = await instance.get(`${RESOURCE}/discussion/reports`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  patchDaoDiscussionReport: async (reportId: number, payload: PatchDaoDiscussionReportRequestDto) => {
    const resData: AxiosResponse<PatchDaoDiscussionReportResponseDto> = await instance.patch(`${RESOURCE}/discussion/reports/${reportId}`, payload, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },
});
