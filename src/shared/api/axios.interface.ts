import { type AxiosRequestConfig } from "axios";

export interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  authRequired?: boolean;
}

export const customConfig: CustomAxiosRequestConfig = { authRequired: true };
