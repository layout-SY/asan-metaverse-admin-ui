import { type CURRENCY_TYPES } from "~/shared/config/enums/currency.enum";
import { type TRANSACTION_ACTIONS, type TRANSACTION_TYPES } from "~/entities/sales/model/transaction.enum";

export interface GetCallHistoryListDto {
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export interface GetItemHistoryListDto {
  itemMainCategoryId?: number;
  itemSubCategoryId?: number;
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type GetItemHistoryListResponseDto = {
  id: number;
  transactionId: string;
  transactionSource: string | null;
  transactionItemCount: number;
  userId: number;
  userFirstName: string;
  userLastName: string;
  itemId: number;
  itemName: string;
  itemCurrencyType: CURRENCY_TYPES;
  itemMainCategoryName: string;
  itemSubCategoryName: string;
  createdAt: string;
};

export interface GetPointHistoryListDto {
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export interface GetSoriaHistoryListDto {
  transactionType?: TRANSACTION_TYPES;
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type GetSoriaHistoryListResponseDto = {
  id: number;
  transactionId: string;
  transactionType: TRANSACTION_TYPES;
  transactionSource: string | null;
  transactionTarget: string | null;
  transactionAction: TRANSACTION_ACTIONS;
  transactionChangeAmount: number;
  transactionPostBalanceAmount: number;
  transactionNote: string;
  userId: number;
  userFirstName: string;
  userLastName: string;
  itemId: number;
  itemName: string;
  createdAt: string;
};

export interface GetSoriaPlusHistoryListDto {
  transactionType?: TRANSACTION_TYPES;
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}
