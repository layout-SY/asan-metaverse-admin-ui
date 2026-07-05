export type ApiErrorData = unknown;

export type ApiError = {
  code: number;
  statusCode: number;
  message: string;
  path?: string;
  timestamp?: string;
  data?: ApiErrorData;
  cause?: Error;
};

export type ApiResult<TData = void> =
  | {
      success: true;
      data: TData;
      error: null;
    }
  | {
      success: false;
      data: null;
      error: ApiError;
    };

export type ApiErrorFallback = Partial<Omit<ApiError, "code" | "statusCode" | "message">> & {
  code?: number;
  statusCode?: number;
  message?: string;
};

export type ServerResponse<TData> = {
  code: number | null;
  result: number | null;
  success: boolean | null;
  statusCode: number | null;
  message: string | null;
  msg: string | null;
  data: TData | null;
  path: string | null;
  timestamp: string | null;
};
