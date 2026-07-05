import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

const RESOURCE = "/v1/dashboard";

const dashboardModule = (instance: AxiosInstance) => ({
  getTodaySoriaRechargeAmount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/today/soria/recharge`, customConfig);

    const { data } = resData;
    return data;
  },

  getTodayNewUserCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/today/users/new`, customConfig);

    const { data } = resData;
    return data;
  },

  getTodayUserAccessCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/today/users/access`, customConfig);

    const { data } = resData;
    return data;
  },

  getCurrentUserAccessCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/current/users/access`, customConfig);

    const { data } = resData;
    return data;
  },

  getUserCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/users`, customConfig);

    const { data } = resData;
    return data;
  },

  getUserDeviceCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/users/devices`, customConfig);

    const { data } = resData;

    const a = data.androidCount ?? 0;
    const b = data.iosCount ?? 0;
    const c = data.windowsCount ?? 0;

    data.sumCount = a + b + c;

    return data;
  },

  getTodayInquiryCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/today/inquiries`, customConfig);

    const { data } = resData;
    return data;
  },

  getItemSalesCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/sales/items`, customConfig);

    const { data } = resData;
    return data;
  },

  getItemSaleRanking: async () => {
    const resData: any = await instance.get(`${RESOURCE}/sales/items/ranking`, customConfig);

    const { data } = resData;
    return data;
  },

  getTodayVideoViewCount: async () => {
    const resData: any = await instance.get(`${RESOURCE}/today/videos`, customConfig);

    const { data } = resData;
    return data;
  },
});

export default dashboardModule;
