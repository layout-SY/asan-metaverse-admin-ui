/**
 * calendar-picker 내부 상태 훅
 *
 * 책임:
 *  - startDate/endDate formState 관리
 *  - 현재 포커스 selectType (START_DATE | END_DATE) 관리
 *  - 캘린더 표시용 currentYear/currentMonth 관리
 *
 * 의존:
 *  - React (상태 훅)
 *  - 같은 디렉토리의 types.ts (Partial<DateRange>)
 *
 * 단방향 의존 규칙: calendar-picker.tsx → useDateRangeState → date-range(utils)
 * 역방향 import 금지.
 */

import { useState } from "react";

import type { DateRange } from "../model/types";

export const enum SELECT_TYPE {
  START_DATE,
  END_DATE,
}

export type FormStateDto = {
  startDate?: string;
  endDate?: string;
};

const buildInitState = (): FormStateDto => ({
  startDate: undefined,
  endDate: undefined,
});

export type UseDateRangeStateReturn = {
  formState: FormStateDto;
  currentSelectType: SELECT_TYPE | null;
  currentYear: number;
  currentMonth: number;

  setFormState: React.Dispatch<React.SetStateAction<FormStateDto>>;
  setRange: (range: Partial<DateRange>) => void;
  setSelectType: (type: SELECT_TYPE | null) => void;
  setCurrentYear: React.Dispatch<React.SetStateAction<number>>;
  setCurrentMonth: React.Dispatch<React.SetStateAction<number>>;

  nextMonth: () => void;
  prevMonth: () => void;
  goToToday: () => void;
  reset: () => void;
};

export const useDateRangeState = (): UseDateRangeStateReturn => {
  const [formState, setFormState] = useState<FormStateDto>(buildInitState);
  const [currentSelectType, setCurrentSelectType] = useState<SELECT_TYPE | null>(null);

  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(new Date().getMonth());

  const setRange = (range: Partial<DateRange>) => {
    setFormState((prev) => ({
      ...prev,
      startDate: range.startDate,
      endDate: range.endDate,
    }));
  };

  const setSelectType = (type: SELECT_TYPE | null) => {
    setCurrentSelectType(type);
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const goToToday = () => {
    const date = new Date();
    setCurrentYear(date.getFullYear());
    setCurrentMonth(date.getMonth());
  };

  const reset = () => {
    setFormState(buildInitState());
    setCurrentSelectType(null);
    const today = new Date();
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
  };

  return {
    formState,
    currentSelectType,
    currentYear,
    currentMonth,
    setFormState,
    setRange,
    setSelectType,
    setCurrentYear,
    setCurrentMonth,
    nextMonth,
    prevMonth,
    goToToday,
    reset,
  };
};
