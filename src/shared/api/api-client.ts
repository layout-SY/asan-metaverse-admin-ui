import type { AxiosInstance, AxiosRequestConfig } from "axios";

import { toApiResult } from "~/shared/api/common/api-result";
import type { ApiResult, ServerResponse } from "~/shared/api/common/api-result/types";

export type ApiClient = {
  get: <TData = void>(url: string, config?: AxiosRequestConfig) => Promise<ApiResult<TData>>;
  post: <TData = void, TBody = undefined>(url: string, data?: TBody, config?: AxiosRequestConfig<TBody>) => Promise<ApiResult<TData>>;
  patch: <TData = void, TBody = undefined>(url: string, data?: TBody, config?: AxiosRequestConfig<TBody>) => Promise<ApiResult<TData>>;
  delete: <TData = void>(url: string, config?: AxiosRequestConfig) => Promise<ApiResult<TData>>;
};

export const createApiClient = (instance: AxiosInstance): ApiClient => ({
  get: async <TData = void>(url: string, config?: AxiosRequestConfig) => {
    const response = await instance.get<ServerResponse<TData>, ServerResponse<TData>>(url, config);
    return toApiResult<TData>(response);
  },

  post: async <TData = void, TBody = undefined>(url: string, data?: TBody, config?: AxiosRequestConfig<TBody>) => {
    const response = await instance.post<ServerResponse<TData>, ServerResponse<TData>, TBody | undefined>(url, data, config);
    return toApiResult<TData>(response);
  },

  patch: async <TData = void, TBody = undefined>(url: string, data?: TBody, config?: AxiosRequestConfig<TBody>) => {
    const response = await instance.patch<ServerResponse<TData>, ServerResponse<TData>, TBody | undefined>(url, data, config);
    return toApiResult<TData>(response);
  },

  delete: async <TData = void>(url: string, config?: AxiosRequestConfig) => {
    const response = await instance.delete<ServerResponse<TData>, ServerResponse<TData>>(url, config);
    return toApiResult<TData>(response);
  },
});
