import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type AnswerInquiryDto, type GetInquiryListDto, type GetInquiryResponseDto } from "./inquiry.dto";

const RESOURCE = "/v1/inquiries";

const inquiryModule = (instance: AxiosInstance) => ({
  getInquiryList: async (params: GetInquiryListDto) => {
    const resData = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getInquiry: async (inquiryId: number): Promise<GetInquiryResponseDto> => {
    const resData = await instance.get(`${RESOURCE}/${inquiryId}`, customConfig);

    const { data } = resData;
    return data;
  },

  answerInquiry: async (inquiryId: number, payload: AnswerInquiryDto) => {
    const formData = new FormData();
    formData.append("message", payload.message);
    formData.append("isSendEmail", `${payload.isSendEmail}`);
    if (payload.file) {
      formData.append("file", payload.file);
    }

    await instance.post(`${RESOURCE}/${inquiryId}/answer`, formData, {
      ...customConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
});

export default inquiryModule;
