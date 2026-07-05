/**
 * useWeekFromClickBehavior (도메인 훅)
 *
 * 클릭한 날짜를 startDate 로, +offsetDays(기본 7)을 endDate 로 자동 지정하는 정책.
 *
 * controls 옵션:
 *  - 미지정/false → 고정 offset (기존 동작)
 *  - true → 숫자 입력 컨트롤 노출 (기본 min=1)
 *  - { min?, max?, label? } → 범위/라벨 커스터마이즈
 *
 * 모달 내부에서 사용자가 input 값을 변경하면:
 *  - 현 startDate 가 있으면 endDate 를 새 offset 으로 재계산하여 즉시 반영.
 *  - 현 startDate 가 없으면 재계산 없음(클릭 시점에 새 offset 적용).
 *  - 변경값은 도메인 wrapper 의 useState 에 보존되어 모달 재오픈 시 복원된다.
 *
 * 정책 어휘 캡슐화:
 *  - "offsetDays" 키는 이 도메인 훅 내부에서만 알려진 약속.
 *  - prim(useCalendarBehavior) 및 표시 계층(calendar-picker) 은 키 의미를 모른다.
 *
 * 의존:
 *  - ./useCalendarBehavior (prim)
 *  - ../../utils/date-range (selectWeekFromClick)
 *  - ../../types
 */

import { useCallback, useMemo, useRef, useState } from "react";

import type { CalendarBehaviors, ControlSpec, DateRange } from "../../types";
import { selectWeekFromClick } from "../../utils/date-range";

import { useCalendarBehavior } from "./useCalendarBehavior";

const OFFSET_KEY = "offsetDays";

type ControlsOption = boolean | { min?: number; max?: number; label?: string };

type Options = {
  initialRange?: Partial<DateRange>;
  weekOffsetDays?: number;
  /**
   * 모달 내부에서 offset 을 직접 입력할 수 있게 한다.
   * true 또는 객체 지정 시 활성화.
   */
  controls?: ControlsOption;
};

const isControlsEnabled = (controls: ControlsOption | undefined): boolean => {
  if (controls === true) return true;
  if (typeof controls === "object" && controls !== null) return true;
  return false;
};

export const useWeekFromClickBehavior = (opts: Options = {}): CalendarBehaviors => {
  const initialOffset = opts.weekOffsetDays ?? 7;
  const [currentOffset, setCurrentOffset] = useState<number>(initialOffset);

  // onSelectDate 콜백이 항상 최신 offset 을 읽되, deps 변경으로 인한 재합성을 피하기 위해 ref 활용
  const offsetRef = useRef<number>(currentOffset);
  offsetRef.current = currentOffset;

  const controlsEnabled = isControlsEnabled(opts.controls);
  const controlsObj = typeof opts.controls === "object" && opts.controls !== null ? opts.controls : undefined;
  const min = controlsObj?.min ?? 1;
  const max = controlsObj?.max;
  const label = controlsObj?.label ?? "기간(일)";

  const controls = useMemo<ControlSpec[] | undefined>(() => {
    if (!controlsEnabled) return undefined;
    return [
      {
        key: OFFSET_KEY,
        kind: "number",
        label,
        value: currentOffset,
        min,
        max,
      },
    ];
  }, [controlsEnabled, currentOffset, label, min, max]);

  const onSelectDate = useCallback<CalendarBehaviors["onSelectDate"]>((date, _current, selectType, params) => {
    const fromParams = params?.[OFFSET_KEY];
    const offset = typeof fromParams === "number" ? fromParams : offsetRef.current;
    return selectWeekFromClick(date, offset, selectType);
  }, []);

  const onControlsChange = useCallback<NonNullable<CalendarBehaviors["onControlsChange"]>>((current, params) => {
    const newOffset = params[OFFSET_KEY];
    if (typeof newOffset !== "number" || Number.isNaN(newOffset)) return null;

    setCurrentOffset(newOffset);

    if (!current.startDate) return null;

    const startDateObj = new Date(current.startDate);
    if (Number.isNaN(startDateObj.getTime())) return null;

    return selectWeekFromClick(startDateObj, newOffset, "start");
  }, []);

  return useCalendarBehavior({
    initialRange: opts.initialRange,
    onSelectDate,
    controls,
    onControlsChange: controlsEnabled ? onControlsChange : undefined,
  });
};
