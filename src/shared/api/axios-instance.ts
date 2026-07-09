import axios from "axios";
import { type CustomAxiosRequestConfig } from "~/shared/api/axios.interface";
import { LOCAL_STORAGE_ACCESS_TOKEN_KEY } from "~/shared/config/constants";
import { CustomException } from "~/shared/lib/exceptions/custom.exception";
import { toApiError } from "~/shared/api/common/api-result";
import { toServerResponse } from "~/shared/api/common/api-result/server-response";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  if ((config as CustomAxiosRequestConfig).authRequired) {
    const accessToken = localStorage.getItem(LOCAL_STORAGE_ACCESS_TOKEN_KEY);
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res.data,
  async (err: unknown) => {
    if (axios.isAxiosError(err) && err.response) {
      const { data, status } = err.response;
      const apiError = toApiError(toServerResponse(data), { statusCode: status, message: err.message, cause: err });
      const rawMessage = apiError.message;
      let message = rawMessage;

      if (rawMessage.includes("Validation failed")) {
        message = "필수 입력 값을 입력해주세요.";
      }

      throw new CustomException({
        ...apiError,
        message,
      });
    }

    if (axios.isAxiosError(err) && err.request) {
      console.error("No response received:", JSON.stringify(err.request));
      return Promise.reject(err);
    }

    if (err instanceof Error) {
      console.error("Error", err.message);
    }

    return Promise.reject(err);
  },
);

export default axiosInstance;
