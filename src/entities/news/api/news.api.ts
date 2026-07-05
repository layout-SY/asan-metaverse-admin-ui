import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type BatchUpdateNewsListDto, type CreateNewsDto, type GetNewsCommenListDto, type GetNewsListDto, type GetNewsResponseDto, type UpdateNewsDto } from "./news.dto";

const RESOURCE = "/v1/news";

const newsModule = (instance: AxiosInstance) => ({
  createNews: async (payload: CreateNewsDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },

  getNewsList: async (params: GetNewsListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  batchUpdateNewsList: async (payload: BatchUpdateNewsListDto) => {
    await instance.patch(`${RESOURCE}/batch`, payload, customConfig);
  },

  getNews: async (newsId: number): Promise<GetNewsResponseDto> => {
    const resData: any = await instance.get(`${RESOURCE}/${newsId}`, customConfig);

    const { data } = resData;
    return data;
  },

  updateNews: async (newsId: number, payload: UpdateNewsDto) => {
    await instance.patch(`${RESOURCE}/${newsId}`, payload, customConfig);
  },

  deleteNews: async (newsId: number) => {
    await instance.delete(`${RESOURCE}/${newsId}`, customConfig);
  },

  getNewsCommentList: async (newsId: number, params: GetNewsCommenListDto) => {
    const resData: any = await instance.get(`${RESOURCE}/${newsId}/comments`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  deleteNewsComment: async (newsId: number, newsCommentId: number) => {
    await instance.delete(`${RESOURCE}/${newsId}/comments/${newsCommentId}`, customConfig);
  },
});

export default newsModule;
