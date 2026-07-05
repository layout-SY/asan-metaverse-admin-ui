import { type FAQ_TYPES } from "~/entities/faq/model/faq.enum";
import { type LANGUAGES } from "~/shared/config/enums/language.enum";

export type CreateFaqDto = {
  language: LANGUAGES;
  type: FAQ_TYPES;
  question: string;
  answer: string;
  isVisible?: boolean;
};

export type UpdateFaqDto = Partial<CreateFaqDto>;

export interface GetFaqListDto {
  language?: LANGUAGES;
  type?: FAQ_TYPES;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type GetFaqListResponseDto = {
  id: number;
  faqLanguage: LANGUAGES;
  faqType: FAQ_TYPES;
  faqQuestion: string;
  faqIsVisible: number;
  createdAt: string;
};

export type BatchUpdateFaqListDto = {
  faqIds: number[];
  isVisible?: boolean;
};
