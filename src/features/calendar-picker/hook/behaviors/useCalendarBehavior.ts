/**
 * useCalendarBehavior (prim 훅)
 *
 * 도메인 훅이 합성한 정책(onSelectDate) 과 메타(controls / onControlsChange / constraints) 를
 * `CalendarBehaviors` 단일 객체로 묶어 반환한다.
 *
 * 정책 어휘 무지 원칙:
 *  - 이 prim 훅은 selectFreeRange / selectWeekFromClick 등 정책 함수를 호출하지 않는다.
 *  - `params` 내용 키(offsetDays 등) 의 의미를 해석하지 않는다.
 *  - 정책 합성은 도메인 훅(useFreeRangeBehavior, useWeekFromClickBehavior 등) 책임이다.
 *
 * prim 의 책임:
 *  - disablePast → isDateDisabled 변환 (단일 횡단 제약).
 *  - initialRange / controls / onControlsChange / onSelectDate 를 안정적으로 묶어 반환.
 *
 * 의존: ../types
 */

import { useMemo } from "react";

import type { CalendarBehaviors, ControlParams, ControlSpec, DateRange } from "../../model/types";

export type CalendarConstraints = {
  disablePast?: boolean;
  maxRangeDays?: number;
};

type Options = {
  initialRange?: Partial<DateRange>;
  constraints?: CalendarConstraints;
  onSelectDate: CalendarBehaviors["onSelectDate"];
  controls?: ControlSpec[];
  onControlsChange?: CalendarBehaviors["onControlsChange"];
};

export const useCalendarBehavior = (opts: Options): CalendarBehaviors => {
  const { initialRange, constraints, onSelectDate, controls, onControlsChange } = opts;
  const disablePast = constraints?.disablePast;
  const maxRangeDays = constraints?.maxRangeDays;
  const initialStart = initialRange?.startDate;
  const initialEnd = initialRange?.endDate;

  return useMemo<CalendarBehaviors>(() => {
    const isDateDisabled: CalendarBehaviors["isDateDisabled"] = disablePast
      ? (d: Date) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return d.getTime() < today.getTime();
        }
      : undefined;

    return {
      initialRange,
      onSelectDate,
      isDateDisabled,
      controls,
      onControlsChange,
    };
  }, [disablePast, maxRangeDays, initialStart, initialEnd, initialRange, onSelectDate, controls, onControlsChange]);
};

export type { ControlParams };
