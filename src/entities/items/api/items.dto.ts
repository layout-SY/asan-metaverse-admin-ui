import { type SCOPE } from "~/shared/config/enums/common.enum";
import { type CURRENCY_TYPES } from "~/shared/config/enums/currency.enum";
import { type ITEM_GENDERS, type ITEM_STATUS } from "~/entities/items/model/item.enum";

export type ItemDto = {
  id: number;
  name: string;
  description: string;
  scopeMetaverse: boolean;
  scopeWeb: boolean;
  mainCategoryId?: number;
  mainCategoryName?: string;
  subCategoryId?: number;
  subCategoryName?: string;
  gender: ITEM_GENDERS;
  paymentType: CURRENCY_TYPES;
  saleAmount: number;
  soriaPaymentAmount: number;
  status: ITEM_STATUS;
  createdAt: string;
  updatedAt: string;
  newBadgeUntil?: string;
  newItem?: boolean;
  //
  excludeFromEventReward: 0 | 1;
  images: {
    id: number;
    url: string;
    itemId: number;
  }[];
};

export type CreateItemDto = Omit<
  ItemDto,
  "id" | "scopeMetaverse" | "scopeWeb" | "mainCategoryId" | "mainCategoryName" | "subCategoryId" | "subCategoryName" | "createdAt" | "updatedAt" | "images"
> & {
  id?: number;
  mainCategoryId?: number;
  subCategoryId?: number;
  scopeMetaverse?: boolean;
  scopeWeb?: boolean;
  imageUuid?: string;
  assetUuid?: string;
};

export type UpdateItemDto = Partial<CreateItemDto>;

export interface GetItemListDto {
  mainCategoryId?: number;
  subCategoryId?: number;
  gender?: ITEM_GENDERS;
  paymentType?: CURRENCY_TYPES;
  scope?: SCOPE;
  status?: ITEM_STATUS;
  by?: string;
  keyword?: string;
  size: number;
  page: number;
}

export type GetMaxItemIdByCategoryAndGenderQueryDto = Pick<ItemDto, "mainCategoryId" | "subCategoryId" | "gender">;

export type GetItemListResponseDto = Omit<ItemDto, "description">;

export type BatchUpdateItemListDto = {
  itemIds: number[];
  status?: ITEM_STATUS;
};

export interface uploadItemImageDto {
  //
}

export interface uploadItemAssetDto {
  //
}
