import { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";

import type { ApiError, ApiResult } from "~/shared/api/common/api-result";

import { useDialog } from "~/shared/ui/dialog";
import useLanguage from "~/shared/lib/hooks/use-language";

type ApiCallOptions<T> = {
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError | unknown) => void;
  silent?: boolean;
};

export type ExecuteResult<T> = ApiResult<T> | { canceled: true };
export interface ExecuteFn {
  <T>(apiCall: () => Promise<ApiResult<T>>, options?: ApiCallOptions<T>): Promise<ExecuteResult<T>>;
  <T>(apiCall: () => Promise<T>, options?: ApiCallOptions<T>): Promise<T | undefined>;
}

const isApiResultShape = <T,>(value: unknown): value is ApiResult<T> => {
  if (value === null || typeof value !== "object") return false;
  return "success" in value && "data" in value && "error" in value && typeof value.success === "boolean";
};

const extractErrorMessage = (error: unknown): string | null => {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message: unknown }).message;
    return typeof message === "string" ? message : null;
  }
  return null;
};

const useApi = () => {
  const controllersRef = useRef<Set<AbortController>>(new Set());
  const isMountedRef = useRef(true);
  const seqRef = useRef(0);
  const [isLoading, setIsLoading] = useState(false);
  const Dialog = useDialog();
  const { mui } = useLanguage();

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      controllersRef.current.forEach((controller) => controller.abort());
      controllersRef.current.clear();
    };
  }, []);

  const showErrorDialog = useCallback(
    (error: unknown) => {
      const message = extractErrorMessage(error);
      if (message === null) return;
      const translated = (mui as Record<string, string>)[`_api_err_${message}`];
      Dialog.alert({ content: <p>{translated ?? message}</p> });
    },
    [mui, Dialog],
  );

  const handleFailure = useCallback(
    (error: ApiError | unknown, opts: { onError?: (error: ApiError | unknown) => void; silent: boolean; source: "result" | "throw" }) => {
      if (opts.onError) {
        opts.onError(error);
        return;
      }
      if (!opts.silent) {
        showErrorDialog(error);
        return;
      }
      if (process.env.NODE_ENV !== "production") {
        const hint =
          opts.source === "result"
            ? "[useApi] Unhandled ApiResult error (silent default). Pass `silent: false`, `onError`, or branch on the returned ApiResult."
            : "[useApi] Unhandled thrown error (silent default). Pass `silent: false`, `onError`, or migrate the API to ApiResult contract.";
        console.warn(hint, error);
      }
    },
    [showErrorDialog],
  );

  const executeImpl = useCallback(
    async <T,>(apiCall: () => Promise<ApiResult<T> | T>, options?: ApiCallOptions<T>): Promise<ExecuteResult<T> | T | undefined> => {
      const { onSuccess, onError, silent = true } = options ?? {};

      const controller = new AbortController();
      controllersRef.current.add(controller);

      const currentSeq = ++seqRef.current;

      try {
        setIsLoading(true);
        const raw = await apiCall();

        const isLatest = isMountedRef.current && currentSeq === seqRef.current;
        const isApiResult = isApiResultShape<T>(raw);

        if (!isLatest) {
          return isApiResult ? ({ canceled: true } as ExecuteResult<T>) : undefined;
        }

        if (isApiResult) {
          if (raw.success) {
            onSuccess?.(raw.data);
          } else {
            handleFailure(raw.error, { onError, silent, source: "result" });
          }
          return raw;
        }

        onSuccess?.(raw);
        return raw;
      } catch (err: unknown) {
        if (axios.isCancel(err) || (err instanceof DOMException && err.name === "AbortError")) {
          return undefined;
        }
        if (!isMountedRef.current || currentSeq !== seqRef.current) {
          return undefined;
        }

        handleFailure(err, { onError, silent, source: "throw" });

        return undefined;
      } finally {
        controllersRef.current.delete(controller);
        if (currentSeq === seqRef.current) {
          setIsLoading(false);
        }
      }
    },
    [handleFailure],
  );

  const execute = executeImpl as unknown as ExecuteFn;

  return { execute, isLoading };
};

export default useApi;
