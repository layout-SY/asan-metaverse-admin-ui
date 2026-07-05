import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type BatchUpdateFaqListDto, type CreateFaqDto, type GetFaqListDto, type UpdateFaqDto } from "./faq.dto";

const RESOURCE = "/v1/faqs";

const faqModule = (instance: AxiosInstance) => ({
  createFaq: async (payload: CreateFaqDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },
  getFaqs: async (params: GetFaqListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },
  getFaqById: async (faqId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${faqId}`, customConfig);

    const { data } = resData;
    return data;
  },
  updateFaqById: async (faqId: number, payload: UpdateFaqDto) => {
    await instance.patch(`${RESOURCE}/${faqId}`, payload, customConfig);
  },
  batchUpdateFaqList: async (payload: BatchUpdateFaqListDto) => {
    await instance.patch(`${RESOURCE}/batch`, payload, customConfig);
  },
  deleteFaqById: async (faqId: number) => {
    await instance.delete(`${RESOURCE}/${faqId}`, customConfig);
  },
});

export default faqModule;
