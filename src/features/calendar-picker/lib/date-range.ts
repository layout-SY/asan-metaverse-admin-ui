/**
 * calendar-picker 순수 함수 유틸 (Phase 2)
 *
 * - React/pubsub에 의존하지 않는다.
 * - 기존 calendar-picker.tsx 내 인라인 로직을 동일 동작으로 추출했다.
 * - 의존: ~/shared/lib/utils/date.util.getDateAndTimeFromDateWithDayOffset
 */

import { getDateAndTimeFromDateWithDayOffset } from "~/shared/lib/utils/date.util";

import type { DateRange } from "../model/types";

export type FreeRangeSelectType = "start" | "end";

/**
 * 임의 문자열 입력을 "YYYY-MM-DD"로 정규화한다.
 * 잘못된 입력에 대해서는 undefined 를 반환한다.
 *
 * (calendar-picker.tsx 기존 L65~70 로직과 동일)
 */
export const getNormalizedDateValue = (dateStr?: string): string | undefined => {
  if (!dateStr) return undefined;
  const parsedDate = new Date(dateStr);
  if (Number.isNaN(parsedDate.getTime())) return undefined;
  return getDateAndTimeFromDateWithDayOffset(parsedDate).date;
};

/**
 * 자유 범위 선택 정책 (start/end 포커스 토글 기반).
 *
 * (calendar-picker.tsx 기존 L139~180 분기를 순수 함수화)
 *
 * - selectType === "start":
 *   - endDate 없으면 startDate만 갱신.
 *   - 클릭 날짜가 기존 endDate보다 늦으면 (start ← prev.end, end ← clicked) 로 스왑.
 *   - 그렇지 않으면 startDate 갱신.
 * - selectType === "end":
 *   - startDate 없으면 endDate만 갱신.
 *   - 클릭 날짜가 기존 startDate보다 이르면 (start ← clicked, end ← prev.start) 로 스왑.
 *   - 그렇지 않으면 endDate 갱신.
 *
 * NOTE: currentSelectType 토글 자체는 호출자(컴포넌트/훅) 책임이다.
 * 이 함수는 형 변환된 다음 range 만 반환한다.
 */
export const selectFreeRange = (date: Date, current: Partial<DateRange>, selectType: FreeRangeSelectType): Partial<DateRange> => {
  const clickedDateStr = getDateAndTimeFromDateWithDayOffset(date).date;

  if (selectType === "start") {
    if (!current.endDate) {
      return { ...current, startDate: clickedDateStr };
    }
    const endDateObj = new Date(current.endDate);
    if (date.getTime() > endDateObj.getTime()) {
      return {
        ...current,
        startDate: current.endDate,
        endDate: clickedDateStr,
      };
    }
    return { ...current, startDate: clickedDateStr };
  }

  // selectType === "end"
  if (!current.startDate) {
    return { ...current, endDate: clickedDateStr };
  }
  const startDateObj = new Date(current.startDate);
  if (date.getTime() < startDateObj.getTime()) {
    return {
      ...current,
      startDate: clickedDateStr,
      endDate: current.startDate,
    };
  }
  return { ...current, endDate: clickedDateStr };
};

/**
 * 클릭한 날짜를 기준으로 offsetDays 만큼 뒤를 endDate로 자동 지정한다.
 *
 * 도메인 prim 훅(useWeekFromClickBehavior 등)에서 재사용한다.
 */
export const selectWeekFromClick = (date: Date, offsetDays: number = 7, selectType: FreeRangeSelectType): DateRange => {
  if (selectType === "start") {
    return {
      startDate: getDateAndTimeFromDateWithDayOffset(date, 0, selectType).date,
      endDate: getDateAndTimeFromDateWithDayOffset(date, offsetDays, selectType).date,
    };
  } else {
    return {
      startDate: getDateAndTimeFromDateWithDayOffset(date, offsetDays, selectType).date,
      endDate: getDateAndTimeFromDateWithDayOffset(date, 0, selectType).date,
    };
  }
};
