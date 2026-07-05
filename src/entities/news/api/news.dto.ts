import { type LANGUAGES } from "~/shared/config/enums/language.enum";
import { type NEWS_COMMENT_DELETED_BY, type NEWS_STATUS, type NEWS_TYPES } from "~/entities/news/model/news.enum";

export type CreateNewsDto = {
  type: NEWS_TYPES;
  status: NEWS_STATUS;
  isPinned: boolean;
  translations: CreateNewsTranslationDto[];
};

export type CreateNewsTranslationDto = {
  language: LANGUAGES;
  title: string;
  content: string;
};

export enum GetNewsListSearchByTypes {
  TITLE = "TITLE",
  TITLE_CONTENT = "TITLE_CONTENT",
}

export interface GetNewsListDto {
  language?: LANGUAGES;
  type?: NEWS_TYPES;
  status?: NEWS_STATUS;
  by?: GetNewsListSearchByTypes;
  keyword?: string;
  page: number;
  size: number;
}

export type GetNewsListResponseDto = {
  id: number;
  type: NEWS_TYPES;
  title: string;
  viewCount: number;
  status: NEWS_STATUS;
  isPinned: boolean;
  createdAt: string;
};

export type GetNewsListResponsePaginationDto = {
  page: number;
  pageCount: number;
  itemCount: number;
  pinnedItemCount: number;
};

export type BatchUpdateNewsListDto = {
  newsIds: number[];
  status?: NEWS_STATUS;
  isPinned?: boolean;
};

export type GetNewsResponseDto = {
  news: {
    id: number;
    type: NEWS_TYPES;
    status: NEWS_STATUS;
    isPinned: boolean;
    viewCount: number;
    createdAt: string;
    updatedAt: string;
  };
  translations: {
    language: LANGUAGES;
    title: string;
    content: string;
  }[];
};

export type UpdateNewsDto = {
  type?: NEWS_TYPES;
  status?: NEWS_STATUS;
  isPinned?: boolean;
  translations?: {
    language: LANGUAGES;
    title?: string;
    content?: string;
  }[];
};

export interface GetNewsCommenListDto {
  page: number;
  size: number;
}

export type GetNewsCommentListResponseDto = {
  newsCommentId: number;
  newsCommentContent: string;
  newsCommentCreatedAt: string;
  newsCommentUpdatedAt: string;
  newsCommentDeletedAt: string;
  newsCommentDeletedBy: NEWS_COMMENT_DELETED_BY;
  userId: number;
  userCharacterName: string;
};
