import { CustomException } from "~/shared/lib/exceptions/custom.exception";

import { toApiError } from "./api-error.mapper";
import { toServerResponse } from "./server-response";
import type { ServerResponse } from "./types";

/**
 * @deprecated Use ApiResult contract via createApiClient instead.
 * 이 헬퍼는 도메인 API 마이그레이션 기간 동안만 유지되며,
 * 신규 코드는 `createApiClient`가 반환하는 `ApiResult<T>` 계약을 직접 사용해야 한다.
 */
export const unwrapServerResponse = <TData = void>(response: ServerResponse<TData>): TData => {
  const serverResponse = toServerResponse(response);

  if (serverResponse.success === true) {
    return (serverResponse.data ?? undefined) as TData;
  }

  throw new CustomException(toApiError(serverResponse));
};
