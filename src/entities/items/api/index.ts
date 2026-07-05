import axiosInstance from "~/shared/api/axios-instance";
import itemsModule from "./items.api";
import itemCategoryModule from "./item-category.api";

export const itemsApi = itemsModule(axiosInstance);
export const itemCategoryApi = itemCategoryModule(axiosInstance);
