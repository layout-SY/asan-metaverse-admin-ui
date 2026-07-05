import { type INQUIRY_CUSTOMER_TYPES, type INQUIRY_MESSAGE_SENDER_TYPES, type INQUIRY_STATUS, type INQUIRY_TYPE_CODES } from "~/entities/inquiries/model/inquiry.enum";
import { type LANGUAGES } from "~/shared/config/enums/language.enum";

export interface GetInquiryListDto {
  language?: LANGUAGES;
  typeCode?: INQUIRY_TYPE_CODES;
  customerType?: INQUIRY_CUSTOMER_TYPES;
  status?: INQUIRY_STATUS;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type GetInquiryListResponseItemDto = {
  id: number;
  language: LANGUAGES;
  typeCode: INQUIRY_TYPE_CODES;
  subject: string;
  customerType: INQUIRY_CUSTOMER_TYPES;
  customerName: string;
  customerEmail: string;
  status: INQUIRY_STATUS;
  createdAt: string;
  updatedAt: string;
};

export type GetInquiryResponseDto = {
  inquiry: {
    createdAt: string;
    updatedAt: string;
    id: number;
    language: string;
    typeCode: INQUIRY_TYPE_CODES;
    customerType: INQUIRY_CUSTOMER_TYPES;
    customerName: string;
    customerEmail: string;
    customerDevice: string;
    subject: string;
    status: INQUIRY_STATUS;
    isSendEmail: boolean;
    messages: {
      createdAt: string;
      id: number;
      senderType: INQUIRY_MESSAGE_SENDER_TYPES;
      senderName: string;
      senderEmail: string;
      content: string;
      attachments: {
        id: number;
        fileName: string;
        fileUrl: string;
      }[];
    }[];
  };
};

export type AnswerInquiryDto = {
  message: string;
  isSendEmail?: boolean;
  file?: File;
};
