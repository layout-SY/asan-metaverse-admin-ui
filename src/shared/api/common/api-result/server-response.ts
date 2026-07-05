import { isRecord, toBoolean, toNumber, toString } from "~/shared/api/common/util/type-validator";
import { type ServerResponse } from "./types";

export const toServerResponse = <TData>(response: ServerResponse<TData>): ServerResponse<TData> => {
  if (!isRecord(response)) {
    return {
      code: null,
      result: null,
      success: null,
      statusCode: null,
      message: null,
      msg: null,
      data: null,
      path: null,
      timestamp: null,
    };
  }

  return {
    code: toNumber(response.code),
    result: toNumber(response.result),
    success: toBoolean(response.success),
    statusCode: toNumber(response.statusCode),
    message: toString(response.message),
    msg: toString(response.msg),
    data: response.data as TData | null,
    path: toString(response.path),
    timestamp: toString(response.timestamp),
  };
};
