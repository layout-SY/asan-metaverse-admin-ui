import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type GetSalesDto, type GetSalesStatisticsDto, type GetSalesSummaryDto } from "./sales.dto";

const RESOURCE = "v1/sales";

const salesModule = (instance: AxiosInstance) => ({
  getSalesSummary: async (params: GetSalesSummaryDto) => {
    const resData: any = await instance.get(`${RESOURCE}/summary`, { params, ...customConfig });

    const { data } = resData;
    return {
      ...data,
      sumCount: data.rechargeCount + data.canceledCount,
      sumAmount: data.rechargeAmount - data.canceledAmount,
    };
  },

  getSales: async (params: GetSalesDto) => {
    const resData: any = await instance.get(`${RESOURCE}/`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getStatistics: async (params: GetSalesStatisticsDto) => {
    const resData: any = await instance.get(`${RESOURCE}/statistics`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },
});

export default salesModule;
