/**
 * DateRangeField (L5 표현 컴포넌트, Phase 4)
 *
 * - "TextInput × 2 + separator + IconButton + handleOpenCalendar" 묶음을
 *   props-driven 단일 컴포넌트로 추출한다.
 * - 사용처는 value/onChange/behaviors 주입만으로 캘린더 트리거 + 표시 입력을 얻는다.
 * - pubsub 채널/이벤트 이름은 알지 못하며, useCalendarPicker(L4)를 통해 캡슐화된다.
 *
 * 의존:
 *  - ../hook/useCalendarPicker (L4)
 *  - ../model/types (DateRange, CalendarBehaviors)
 *  - ../text-input, ../icon-button
 *  - ~/shared/assets/icons/edit-calendar.icon
 *  - ~/shared/lib/utils/date.util (formatDateToLocalTimezone)
 *
 * 메모이제이션 노트:
 *  value 객체는 부모 렌더 시마다 새 참조일 수 있으나, useCalendarPicker의 open()이
 *  호출 시점에 opts.initialRange 를 읽어 pubsub payload 로 전달하므로 추가 메모이제이션
 *  은 불필요하다. behaviors 훅 측 안정성은 Phase 3 에서 처리됨.
 */

import { type ReactNode } from "react";

import editCalendarIcon from "~/shared/assets/icons/edit-calendar.icon";
import IconButton from "~/shared/ui/icon-button/icon-button";
import TextInput from "~/shared/ui/text-input/text-input";
import { formatDateToLocalTimezone } from "~/shared/lib/utils/date.util";

import { useCalendarPicker } from "../hook/useCalendarPicker";
import { type CalendarBehaviors, type DateRange } from "../model/types";

import "./DateRangeField.css";

type Props = {
  value: Partial<DateRange>;
  onChange: (range: DateRange) => void;
  behaviors: CalendarBehaviors;
  disabled?: boolean;
  startName?: string;
  endName?: string;
  placeholder?: string;
  /** 약한 Slot 주입 — 트리거 아이콘 교체 */
  triggerIcon?: ReactNode;
  /** 트리거 버튼 className override */
  triggerClassName?: string;
};

export const DateRangeField = ({
  value,
  onChange,
  behaviors,
  disabled,
  startName = "startDate",
  endName = "endDate",
  placeholder,
  triggerIcon,
  triggerClassName = "primary-light",
}: Props) => {
  const { open } = useCalendarPicker({
    initialRange: value,
    behaviors,
    onConfirm: onChange,
  });

  return (
    <div className="date-range-field">
      <div className="date-range-field-inputs">
        <TextInput
          name={startName}
          placeholder={placeholder}
          value={formatDateToLocalTimezone(value.startDate ?? "", "YYYY-MM-DD")}
          autoComplete="off"
          disabled={disabled}
          readOnly
        />
        <span className="separator">~</span>
        <TextInput
          name={endName}
          placeholder={placeholder}
          value={formatDateToLocalTimezone(value.endDate ?? "", "YYYY-MM-DD")}
          autoComplete="off"
          disabled={disabled}
          readOnly
        />
      </div>
      <IconButton
        type="button"
        className={triggerClassName}
        title="Calendar"
        onClick={open}
        disabled={disabled}
      >
        {triggerIcon ?? editCalendarIcon}
      </IconButton>
    </div>
  );
};

export default DateRangeField;
