import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type BatchUpdateItemListDto, type CreateItemDto, type GetItemListDto, type GetMaxItemIdByCategoryAndGenderQueryDto, type UpdateItemDto, type uploadItemImageDto } from "./items.dto";

const RESOURCE = "/v1/items";

const itemsModule = (instance: AxiosInstance) => ({
  updateItemExcludeFromEventReward: async (itemId: number) => {
    await instance.patch(`${RESOURCE}/${itemId}/event/reward/toggle`, [], customConfig);
  },

  createItem: async (payload: CreateItemDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },

  getItemList: async (params: GetItemListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getMaxItemIdByCategoryAndGender: async (params: GetMaxItemIdByCategoryAndGenderQueryDto) => {
    const resData: AxiosResponse<{ objectId: number }> = await instance.get(`${RESOURCE}/latest/item`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getItem: async (itemId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${itemId}`, customConfig);

    const { data } = resData;
    return data;
  },

  batchUpdateItems: async (payload: BatchUpdateItemListDto) => {
    await instance.patch(`${RESOURCE}/batch`, payload, customConfig);
  },

  updateItem: async (itemId: number, payload: UpdateItemDto) => {
    await instance.patch(`${RESOURCE}/${itemId}`, payload, customConfig);
  },

  deleteItem: async (itemId: number) => {
    await instance.delete(`${RESOURCE}/${itemId}`, customConfig);
  },

  uploadItemImage: async (payload: uploadItemImageDto) => {
    const resData: any = await instance.post(`${RESOURCE}/images/upload`, payload, {
      ...customConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const { data } = resData;
    return data;
  },

  deleteItemImage: async (itemId: number) => {
    await instance.delete(`${RESOURCE}/${itemId}/images`, customConfig);
  },
});

export default itemsModule;
