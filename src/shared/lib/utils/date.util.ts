import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
/** 일자 오프셋 방향. (도메인-무지 로컬 타입 — feature 의존 제거) */
type DayOffsetSelectType = "start" | "end";

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Formats a UTC date string to the local timezone string.
 *
 * @param {string} val
 * @param {string} format
 * @returns {string} - The formatted date string in the local timezone string.
 *
 * @example
 * formatDateToLocalTimezone("2025-05-20T14:30:00Z", "YYYY-MM-DD HH:mm:ss")
 * => "2025-05-20 23:30:00"
 */
export const formatDateToLocalTimezone = (val: string, format: string = "YYYY-MM-DD HH:mm:ss"): string => {
  const d = dayjs.utc(val);
  if (!d.isValid()) return "-";

  return d.tz(dayjs.tz.guess()).format(format);
};

/** Wall-clock style duration: seconds since midnight semantics (e.g. 3661 → "01:01:01"). Not for ISO timestamps. */
export const formatSecondsToHHMMSS = (totalSeconds: number): string => {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "-";
  const s = Math.floor(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
};

export const formatSecondsToDaysHoursMinutesSeconds = (totalSeconds: number): { days: number; hours: number; minutes: number; seconds: number } => {
  if (totalSeconds <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
};

export const getDefaultYearValues = (): number[] => {
  const YEAR_OF_RELEASE = 2024;
  const currYear = new Date().getFullYear();
  return Array.from({ length: currYear - YEAR_OF_RELEASE + 1 }, (_, i) => YEAR_OF_RELEASE + i);
};

/**
 * Get local date and time with offset (in days) from a given date as formatted strings.
 *
 * @param {Date} date - The base date to offset from.
 * @param {number} offset - Time offset in days (positive for future, negative for past).
 * @returns {{ date: string, time: string }} An object containing:
 * - `date`: Adjusted local date in "YYYY-MM-DD" format
 * - `time`: Adjusted local time in "HH:mm:ss" format
 *
 * @example
 * getDateAndTimeFromDateWithDayOffset(new Date("2025-05-20"), 1);
 * => { date: "2025-05-21", time: "14:30:00" }
 *
 * getDateAndTimeFromDateWithDayOffset(new Date("2025-05-20"), -2);
 * => { date: "2025-05-18", time: "14:30:00" }
 *
 * @note Relies on system timezone (e.g., KST if system is set to KST).
 */
export const getDateAndTimeFromDateWithDayOffset = (date: Date, offset: number = 0, selectType?: DayOffsetSelectType) => {
  const offsetDay = selectType === "start" ? dayjs(date).add(offset, "day") : dayjs(date).add(-offset, "day");

  return {
    date: offsetDay.format("YYYY-MM-DD"),
    time: offsetDay.format("HH:mm:ss"),
  };
};
