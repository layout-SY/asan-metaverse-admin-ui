/**
 * calendar-picker 순수 파생 계산 (P1-b)
 *
 * - React/pubsub 에 의존하지 않는 순수 함수.
 * - 기존 calendar-picker.tsx 의 renderCells(L200~253) 내 파생 로직을 동일 동작으로 추출했다.
 * - JSX/이벤트 핸들러 바인딩/className 최종 조립은 표현 컴포넌트(ui) 책임으로 남긴다.
 */

export type CalendarCell = {
  /** 셀에 표시할 날짜(1-based). 0 이하이거나 daysInMonth 초과면 이전/다음달 placeholder */
  day: number;
  isInMonth: boolean;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  isDisabled: boolean;
};

/**
 * 지정 연/월의 캘린더 그리드 셀 파생값을 계산한다.
 *
 * - 반환 배열 길이는 `Math.ceil((firstDay + daysInMonth) / 7) * 7` (주 단위 정렬).
 * - start/end 는 "YYYY-MM-DD" 문자열(미지정 시 undefined).
 * - today 는 기준 날짜(기본 현재 시각). 내부에서 자정으로 정규화하며 인자를 변형하지 않는다.
 * - isDateDisabled 는 셀이 이번 달에 속할 때만 평가된다.
 *
 * (calendar-picker.tsx 기존 renderCells 로직과 동작 동일)
 */
export const buildCalendarCells = (
  year: number,
  month: number,
  start: string | undefined,
  end: string | undefined,
  today: Date = new Date(),
  isDateDisabled?: (date: Date) => boolean,
): CalendarCell[] => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const startTime = start ? new Date(start).setHours(0, 0, 0, 0) : null;
  const endTime = end ? new Date(end).setHours(0, 0, 0, 0) : null;
  const todayTime = new Date(today).setHours(0, 0, 0, 0);

  const cells: CalendarCell[] = [];

  for (let i = 0; i < totalCells; i++) {
    const day = i - firstDay + 1;

    const date = new Date(year, month, day);
    const time = date.setHours(0, 0, 0, 0);

    const isInMonth = day > 0 && day <= daysInMonth;

    cells.push({
      day,
      isInMonth,
      isToday: isInMonth && time === todayTime,
      isStart: isInMonth && startTime !== null && time === startTime,
      isEnd: isInMonth && endTime !== null && time === endTime,
      isInRange: isInMonth && startTime !== null && endTime !== null && time > startTime && time < endTime,
      isDisabled: isInMonth && isDateDisabled ? isDateDisabled(date) : false,
    });
  }

  return cells;
};
