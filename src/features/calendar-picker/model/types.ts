export type DateRange = {
  startDate: string; // "YYYY-MM-DD"
  endDate: string;
};

export type CalendarSelectType = "start" | "end";

export type CalendarSelectResult = Partial<DateRange> & {
  /**
   * 정책이 다음 클릭의 포커스(selectType)를 지정한다.
   * 미지정 시 calendar-picker 는 현재 포커스를 유지한다.
   */
  nextSelectType?: CalendarSelectType;
};

/**
 * 정책이 모달 내부에 노출하는 일반 파라미터 슬롯.
 * calendar-picker(L5)는 `kind` 만 해석하여 렌더하고, `key` 의 의미는 모른다.
 * 도메인 정책 측이 onSelectDate / onControlsChange 의 params 를 통해 키를 해석한다.
 */
export type ControlSpec = {
  key: string;
  kind: "number" | "preset-chips";
  label: string;
  value: number;
  /** kind === "number" 전용 */
  min?: number;
  max?: number;
  /** kind === "preset-chips" 전용 */
  presets?: number[];
};

export type ControlParams = Record<string, number>;

export type CalendarBehaviors = {
  initialRange?: Partial<DateRange>;
  onSelectDate: (date: Date, current: Partial<DateRange>, selectType: CalendarSelectType, params?: ControlParams) => CalendarSelectResult;
  isDateDisabled?: (date: Date) => boolean;
  isDateHighlighted?: (date: Date) => boolean;
  validate?: (range: Partial<DateRange>) => string | null;
  /**
   * 모달 내부에 표시할 정책 파라미터 컨트롤 명세 배열.
   * 미지정 시 calendar-picker 는 controls 영역 자체를 렌더하지 않는다.
   */
  controls?: ControlSpec[];
  /**
   * controls 값 변경 시 호출. 정책이 현 range 를 재계산할 수 있다.
   * null 반환 시 formState 갱신 없음.
   */
  onControlsChange?: (current: Partial<DateRange>, params: ControlParams) => CalendarSelectResult | null;
};
