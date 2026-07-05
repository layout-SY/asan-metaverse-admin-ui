import type { ApiResult, ServerResponse } from "./types";
import { toApiError } from "./api-error.mapper";
import { toServerResponse } from "./server-response";

export const toApiResult = <TData = void>(response: ServerResponse<TData>): ApiResult<TData> => {
  const serverResponse = toServerResponse<TData>(response);

  if (serverResponse.success === true) {
    return {
      success: true,
      data: (serverResponse.data ?? undefined) as TData,
      error: null,
    };
  }

  return {
    success: false,
    data: null,
    error: toApiError(serverResponse),
  };
};
