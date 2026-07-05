import { type TRANSACTION_METHODS, type TRANSACTION_STATUS } from "~/entities/sales/model/transaction.enum";

export interface getItemHistorySummaryParamsDto {
  year: number;
  month: number;
}

export interface getItemHistoryParamsDto {
  year: number;
  month: number;
}

export interface GetSalesDto {
  method?: TRANSACTION_METHODS;
  status?: TRANSACTION_STATUS;
  startDate: string;
  endDate: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export interface GetSalesSummaryDto {
  startDate: string;
  endDate: string;
}

export type GetSalesSummaryResponseDto = {
  rechargeCount: number;
  rechargeAmount: number;
  canceledCount: number;
  canceledAmount: number;
  soriaRechargeCount: number;
  soriaRechargeAmount: number;
  sumCount: number;
  sumAmount: number;
};

export interface GetSalesStatisticsDto {
  year: number;
  month: number;
}

export type SalesStatisticsDto = {
  date: string;
  item_100002: number;
  item_100003: number;
  item_100004: number;
  item_100005: number;
  item_100006: number;
  item_100007: number;
  dailySalesAmount: number;
  dailyAccSalesAmount: number;
};
