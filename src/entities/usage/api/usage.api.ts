import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type GetCallHistoryListDto, type GetItemHistoryListDto, type GetPointHistoryListDto, type GetSoriaHistoryListDto, type GetSoriaPlusHistoryListDto } from "./usage.dto";

const RESOURCE = "/v1/usage";

const usageModule = (instance: AxiosInstance) => ({
  getCallHistoryList: async (params: GetCallHistoryListDto) => {
    const resData = await instance.get(`${RESOURCE}/calls`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getItemHistoryList: async (params: GetItemHistoryListDto) => {
    const resData = await instance.get(`${RESOURCE}/items`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getPointHistoryList: async (params: GetPointHistoryListDto) => {
    const resData = await instance.get(`${RESOURCE}/points`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getSoriaHistoryList: async (params: GetSoriaHistoryListDto) => {
    const resData = await instance.get(`${RESOURCE}/soria`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getSoriaPlusHistoryList: async (params: GetSoriaPlusHistoryListDto) => {
    const resData = await instance.get(`${RESOURCE}/soria-plus`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },
});

export default usageModule;
