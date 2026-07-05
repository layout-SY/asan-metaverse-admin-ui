export type PaginationDto = {
  page: number;
  pageCount: number;
  itemCount: number;
};

export interface PageSizeQueryDto {
  page: number;
  size: number;
}

// 전체 도메인이 통일되지 않아 발생한 혼선
export interface OptionalPageSizeQueryDto {
  page?: number;
  size?: number;
}

export interface KeywordByQueryDto<TBy extends string = string> {
  by?: TBy;
  keyword?: string;
}

export interface KeywordQueryDto {
  keyword?: string;
}

export interface NullableKeywordByQueryDto<TBy extends string = string> {
  by?: TBy;
  keyword: string | null;
}

export interface SortQueryDto<TSort extends string = string> {
  sort?: TSort;
}

export interface DateRangeQueryDto {
  startDate?: string;
  endDate?: string;
}

/**
 * 전역 작성자 모델
 * DAO/Users 등 여러 도메인에서 공통 사용
 */
export interface DaoAuthorDto {
  id: number;
  name: string;
  role?: string;
}

export type TablePagination = {
  page: number;
  pageCount: number;
};

export type TableItemCountMap<TKey extends string = never> = {
  [key in TKey]: number;
};

export type TableApiResponseDto<S, TKey extends string = never> = {
  content: S[];
  count: {
    totalItemCount: number;
    tabItemCount: TableItemCountMap<TKey>;
  };
  pagination: TablePagination;
};
