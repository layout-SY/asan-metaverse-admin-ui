export type CreateItemCategoryDto = {
  name: string;
  parentItemCategoryId?: number;
};

export type GetItemMainCategoriesResponseDto = {
  id: number;
  name: string;
};

export interface getItemSubCategoriesParamsDto {
  primaryCategoryId: number;
}

export type GetItemSubCategoriesResponseDto = {
  id: number;
  name: string;
  parentId: number;
};

export type UpdateItemCategoryDto = {
  name: string;
  parentItemCategoryId?: number;
};
