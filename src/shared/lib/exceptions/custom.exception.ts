import type { ApiError } from "~/shared/api/common/api-result";

export type CustomExceptionParams = Partial<Omit<ApiError, "message">> & {
  code?: number;
  success?: boolean;
  statusCode?: number;
  message: string;
};

export class CustomException extends Error {
  readonly code: number;
  readonly success?: boolean;
  readonly statusCode?: number;
  readonly data?: ApiError["data"];
  readonly path?: string;
  readonly timestamp?: string;

  constructor(exception: CustomExceptionParams) {
    super(exception.message);

    this.name = "CustomException";

    this.code = exception.code ?? 0;
    this.success = exception.success;
    this.statusCode = exception.statusCode;
    this.data = exception.data;
    this.path = exception.path;
    this.timestamp = exception.timestamp;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
