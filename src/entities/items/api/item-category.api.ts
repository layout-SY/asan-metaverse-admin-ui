import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import {
  type CreateItemCategoryDto,
  type getItemSubCategoriesParamsDto,
  type GetItemMainCategoriesResponseDto,
  type UpdateItemCategoryDto,
  type GetItemSubCategoriesResponseDto,
} from "./item.category.dto";

const RESOURCE = "/v1/object-categories";

const itemCategoryModule = (instance: AxiosInstance) => ({
  createItemCategory: async (payload: CreateItemCategoryDto) => {
    // TODO
    const _payload: any = { ...payload };
    _payload.parentId = _payload.parentItemCategoryId;
    delete _payload.parentItemCategoryId;

    await instance.post(`${RESOURCE}`, _payload, customConfig);
  },
  getItemMainCategories: async (): Promise<GetItemMainCategoriesResponseDto[]> => {
    const resData: any = await instance.get(`${RESOURCE}/primary`, customConfig);

    const { data } = resData;
    return data;
  },
  getItemSubCategories: async (params: getItemSubCategoriesParamsDto): Promise<GetItemSubCategoriesResponseDto[]> => {
    const resData: any = await instance.get(`${RESOURCE}/secondary`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },
  updateItemCategory: async (itemCategoryId: number, payload: UpdateItemCategoryDto) => {
    await instance.patch(`${RESOURCE}/${itemCategoryId}`, payload, customConfig);
  },
});

export default itemCategoryModule;
