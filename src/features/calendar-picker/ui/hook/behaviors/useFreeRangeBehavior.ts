/**
 * useFreeRangeBehavior (도메인 훅)
 *
 * 자유 범위 선택 정책. 포커스(selectType)에 따라 start/end 한쪽을 갱신하고
 * 다음 포커스를 토글하여 반환한다.
 *
 * 옵션:
 *  - disablePast: 오늘 이전 날짜 비활성화.
 *  - maxRangeDays: 향후 validate 도입 예정 (현 단계에서는 미사용).
 *
 * 의존:
 *  - ./useCalendarBehavior (prim)
 *  - ../../utils/date-range (selectFreeRange)
 *  - ../../types
 */

import { useCallback } from "react";

import type { CalendarBehaviors, DateRange } from "../../types";
import { selectFreeRange } from "../../utils/date-range";

import { useCalendarBehavior } from "./useCalendarBehavior";

type Options = {
  initialRange?: Partial<DateRange>;
  disablePast?: boolean;
  maxRangeDays?: number;
};

export const useFreeRangeBehavior = (opts: Options = {}): CalendarBehaviors => {
  const onSelectDate = useCallback<CalendarBehaviors["onSelectDate"]>((date, current, selectType) => {
    return {
      ...selectFreeRange(date, current, selectType),
      nextSelectType: selectType === "start" ? "end" : "start",
    };
  }, []);

  return useCalendarBehavior({
    initialRange: opts.initialRange,
    constraints: {
      disablePast: opts.disablePast,
      maxRangeDays: opts.maxRangeDays,
    },
    onSelectDate,
  });
};
