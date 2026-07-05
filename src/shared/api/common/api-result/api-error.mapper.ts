import type { ApiError, ApiErrorData, ApiErrorFallback, ServerResponse } from "./types";

const UNKNOWN_ERROR_MESSAGE = "UNKNOWN_ERROR";

const toApiErrorData = <TData>(data: TData | null, fallback?: ApiErrorData): ApiErrorData | undefined => {
  if (data === null || data === undefined) {
    return fallback;
  }

  return data as ApiErrorData;
};

/**
 * 정규화된 `ServerResponse`(toServerResponse 결과)를 받아 `ApiError`로 매핑한다.
 * 호출 측에서 사전에 `toServerResponse`로 정규화한 후 전달해야 한다.
 */
export const toApiError = <TData>(serverResponse: ServerResponse<TData>, fallback?: ApiErrorFallback): ApiError => {
  return {
    code: serverResponse.code ?? serverResponse.result ?? fallback?.code ?? 0,
    statusCode: serverResponse.statusCode ?? fallback?.statusCode ?? 0,
    message: serverResponse.message ?? serverResponse.msg ?? fallback?.message ?? UNKNOWN_ERROR_MESSAGE,
    path: serverResponse.path ?? fallback?.path,
    timestamp: serverResponse.timestamp ?? fallback?.timestamp,
    data: toApiErrorData(serverResponse.data, fallback?.data),
    cause: fallback?.cause,
  };
};
