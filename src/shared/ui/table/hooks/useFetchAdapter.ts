import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type TableApiResponseDto, type TableItemCountMap, type TablePagination } from "~/shared/api/common/dto";
import useApi from "~/shared/lib/hooks/use-api";
import { debounce, throttle } from "~/shared/lib/utils/performance.util";

type FetchAdapterProps<TQuery, TItem, TRow, TKey extends string = never> = {
  mapRow: (row: TItem) => TRow;
  searchState: TQuery;
  fetchApi: (params: TQuery) => Promise<TableApiResponseDto<TItem, TKey>>;
  enabled?: boolean;
  debounceMs?: number;
  throttleMs?: number;
};

export const useFetchAdapter = <TQuery, TItem, TRow, TKey extends string = never>({
  mapRow,
  searchState,
  fetchApi,
  enabled = true,
  debounceMs = 0,
  throttleMs = 0,
}: FetchAdapterProps<TQuery, TItem, TRow, TKey>) => {
  const { execute } = useApi();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [fetchedData, setFetchedData] = useState<TItem[]>([]);
  const [fetchedPagination, setFetchedPagination] = useState<TablePagination>({ page: 1, pageCount: 1 });
  const [fetchedCount, setFetchedCount] = useState<{ totalItemCount: number; tabItemCount: TableItemCountMap<TKey> }>();
  const requestSequenceRef = useRef<number>(0);

  const requestTableValues = useCallback(() => {
    const requestSequence = requestSequenceRef.current + 1;
    requestSequenceRef.current = requestSequence;

    setIsLoading(true);
    execute(() => fetchApi(searchState), {
      onSuccess: (data) => {
        if (requestSequenceRef.current !== requestSequence) {
          return;
        }
        const { content, pagination, count } = data;
        setFetchedData(content);
        setFetchedPagination(pagination);
        setFetchedCount(count);
        setIsLoading(false);
      },
      onError: () => {
        if (requestSequenceRef.current !== requestSequence) {
          return;
        }
        setIsLoading(false);
      },
    });
  }, [execute, fetchApi, searchState]);

  const requestTableValuesWithPerfControl = useMemo(() => {
    if (debounceMs > 0) return debounce(requestTableValues, debounceMs);
    if (throttleMs > 0) return throttle(requestTableValues, throttleMs);
    return requestTableValues;
  }, [debounceMs, requestTableValues, throttleMs]);

  useEffect(() => {
    if (!enabled) return;
    requestTableValuesWithPerfControl();
  }, [enabled, requestTableValuesWithPerfControl]);

  const rows = useMemo(() => {
    return fetchedData.map((row: TItem): TRow => mapRow(row));
  }, [fetchedData, mapRow]);

  const refetch = useCallback(() => {
    requestTableValues();
  }, [requestTableValues]);

  return {
    isLoading,
    setIsLoading,
    rows,
    fetchedPagination,
    refetch,
    fetchedData,
    tabCount: fetchedCount?.tabItemCount,
    totalItemCount: fetchedCount?.totalItemCount,
  };
};
