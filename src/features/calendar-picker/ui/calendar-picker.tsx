import "./calendar-picker.css";

import { useEffect, useState } from "react";

import useLanguage from "~/shared/lib/hooks/use-language";

import usePubSub from "~/shared/lib/pub-sub";
import { type PubSubEvents } from "~/shared/lib/pub-sub/events";

import chevronLeftIcon from "~/shared/assets/icons/chevron-left.icon";
import chevronRightIcon from "~/shared/assets/icons/chevron-right.icon";

import Popup from "~/shared/ui/popup/popup";
import Button from "~/shared/ui/button/button";

import { SELECT_TYPE, useDateRangeState } from "./hook/useDateRangeState";
import type { CalendarBehaviors, CalendarSelectType, ControlParams, ControlSpec, DateRange } from "./types";
import { getNormalizedDateValue } from "./utils/date-range";

type CalendarPickerCallback = PubSubEvents["open-calendar-picker"]["callback"];

const CalendarPicker = () => {
  const { mui } = useLanguage();
  const { pubsub } = usePubSub();

  const monthNames = [
    mui["_calendar_january"],
    mui["_calendar_february"],
    mui["_calendar_march"],
    mui["_calendar_april"],
    mui["_calendar_may"],
    mui["_calendar_june"],
    mui["_calendar_july"],
    mui["_calendar_august"],
    mui["_calendar_september"],
    mui["_calendar_october"],
    mui["_calendar_november"],
    mui["_calendar_december"],
  ];

  const [callback, setCallback] = useState<CalendarPickerCallback | null>(null);
  const [behaviors, setBehaviors] = useState<CalendarBehaviors | undefined>(undefined);
  const [params, setParams] = useState<ControlParams>({});

  const {
    formState,
    currentSelectType,
    currentYear,
    currentMonth,
    setFormState,
    setSelectType,
    setCurrentYear,
    setCurrentMonth,
    nextMonth,
    prevMonth,
    goToToday,
    reset,
  } = useDateRangeState();

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const _handleOpen = (event: PubSubEvents["open-calendar-picker"]) => {
    const { startDate, endDate, behaviors: incomingBehaviors, callback } = event;

    // behaviors 가 주입된 경우 initialRange 도 우선 적용
    const initialStart = incomingBehaviors?.initialRange?.startDate ?? startDate;
    const initialEnd = incomingBehaviors?.initialRange?.endDate ?? endDate;

    const normalizedStartDate = getNormalizedDateValue(initialStart);
    const normalizedEndDate = getNormalizedDateValue(initialEnd);

    setFormState({
      startDate: normalizedStartDate,
      endDate: normalizedEndDate,
    });
    setCallback(() => callback);
    setBehaviors(incomingBehaviors);

    const initialParams: ControlParams = {};
    incomingBehaviors?.controls?.forEach((spec) => {
      initialParams[spec.key] = spec.value;
    });
    setParams(initialParams);

    if (!normalizedStartDate) {
      const today = new Date();
      setCurrentYear(today.getFullYear());
      setCurrentMonth(today.getMonth());
    } else {
      const startRef = new Date(normalizedStartDate);
      setCurrentYear(startRef.getFullYear());
      setCurrentMonth(startRef.getMonth());
    }

    setSelectType(normalizedStartDate ? SELECT_TYPE.END_DATE : SELECT_TYPE.START_DATE);

    setIsOpen(true);
  };

  const _handleClose = () => {
    reset();
    setBehaviors(undefined);
    setParams({});
    setIsOpen(false);
  };

  useEffect(() => {
    const unsubscribeOpen = pubsub.subscribe("open-calendar-picker", _handleOpen);
    const unsubscribeClose = pubsub.subscribe("close-calendar-picker", _handleClose);
    return () => {
      unsubscribeOpen();
      unsubscribeClose();
    };
  }, []);

  const handleDateClick = (day: number) => {
    if (!behaviors) return;

    const date = new Date(currentYear, currentMonth, day);
    const current: Partial<DateRange> = {
      startDate: formState.startDate,
      endDate: formState.endDate,
    };
    const selectTypeArg: CalendarSelectType = currentSelectType === SELECT_TYPE.START_DATE ? "start" : "end";

    const next = behaviors.onSelectDate(date, current, selectTypeArg, params);

    setFormState((prev) => ({
      ...prev,
      startDate: next.startDate,
      endDate: next.endDate,
    }));

    // default 기능에서만 필요한 파라미터이기 때문에 이를 통해 default 기능인 지를 판별
    // 개인적으로 깔끔하지 않은 느낌
    if (next.nextSelectType) {
      setSelectType(next.nextSelectType === "start" ? SELECT_TYPE.START_DATE : SELECT_TYPE.END_DATE);
    }
  };

  const handleControlChange = (key: string, nextValue: number) => {
    if (!behaviors) return;

    const newParams: ControlParams = { ...params, [key]: nextValue };
    setParams(newParams);

    const current: Partial<DateRange> = {
      startDate: formState.startDate,
      endDate: formState.endDate,
    };
    const result = behaviors.onControlsChange?.(current, newParams);
    if (!result) return;

    setFormState((prev) => ({
      ...prev,
      startDate: result.startDate,
      endDate: result.endDate,
    }));
  };

  const renderControls = () => {
    if (!behaviors?.controls || behaviors.controls.length === 0) return null;

    return (
      <div className="calendar-controls">
        {behaviors.controls.map((spec) => (
          <ControlField key={spec.key} spec={spec} value={params[spec.key] ?? spec.value} onChange={(v) => handleControlChange(spec.key, v)} />
        ))}
      </div>
    );
  };

  const handleConfirm = () => {
    callback?.({
      startDate: formState.startDate ?? "",
      endDate: formState.endDate ?? "",
    });
    _handleClose();
  };

  const renderWeekDays = () => {
    const days = [
      mui["_calendar_sunday"],
      mui["_calendar_monday"],
      mui["_calendar_tuesday"],
      mui["_calendar_wednesday"],
      mui["_calendar_thursday"],
      mui["_calendar_friday"],
      mui["_calendar_saturday"],
    ];
    return (
      <div className="calendar-weekdays">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    const start = formState.startDate ? new Date(formState.startDate).setHours(0, 0, 0, 0) : null;
    const end = formState.endDate ? new Date(formState.endDate).setHours(0, 0, 0, 0) : null;

    const today = new Date().setHours(0, 0, 0, 0);

    const cells = [];

    for (let i = 0; i < totalCells; i++) {
      const day = i - firstDay + 1;

      const date = new Date(currentYear, currentMonth, day);
      const time = date.setHours(0, 0, 0, 0);

      let className = "calendar-cell";
      const isInMonth = day > 0 && day <= daysInMonth;

      if (time === today && isInMonth) {
        className += " calendar-today";
      }

      if (isInMonth && start && time === start) {
        className += " calendar-start";
      }

      if (isInMonth && end && time === end) {
        className += " calendar-end";
      }

      if (isInMonth && start && end && time > start && time < end) {
        className += " calendar-in-range";
      }

      const isDisabledByBehavior = isInMonth && behaviors?.isDateDisabled ? behaviors.isDateDisabled(date) : false;

      cells.push(
        <button
          type="button"
          key={i}
          className={className}
          onClick={() => isInMonth && !isDisabledByBehavior && handleDateClick(day)}
          disabled={!isInMonth || isDisabledByBehavior}
        >
          {isInMonth ? day : ""}
        </button>,
      );
    }

    return <div className="calendar-grid">{cells}</div>;
  };

  return (
    <Popup open={isOpen} close={_handleClose}>
      <div id="calendar-picker" className="custom-popup-content">
        <h1>{mui["_calendar_select_date"]}</h1>

        <hr />

        <header className="sub-header">
          <button type="button" className={currentSelectType === SELECT_TYPE.START_DATE ? "active" : ""} onClick={() => setSelectType(SELECT_TYPE.START_DATE)}>
            {formState.startDate || mui["_start_at"]}
          </button>
          {
            <>
              <span>~</span>

              <button type="button" className={currentSelectType === SELECT_TYPE.END_DATE ? "active" : ""} onClick={() => setSelectType(SELECT_TYPE.END_DATE)}>
                {formState.endDate || mui["_end_at"]}
              </button>
            </>
          }
        </header>

        {renderControls()}

        <header className="main-header">
          <div className="header-item">
            <button type="button" className="icon-button-item" onClick={prevMonth}>
              {chevronLeftIcon}
            </button>
            <div className="">
              <span className="calendar-year">
                {currentYear}
                {mui["_year"]}
              </span>
              <span className="calendar-month">{monthNames[currentMonth]}</span>
            </div>
            <button type="button" className="icon-button-item" onClick={nextMonth}>
              {chevronRightIcon}
            </button>
          </div>
          <div className="button-item">
            <Button type="button" className="outline" title="Cancel" onClick={goToToday}>
              <span className="ellipsis">{mui["_calendar_today"]}</span>
            </Button>
          </div>
        </header>

        <hr />

        {renderWeekDays()}
        {renderCells()}

        <hr />

        <div className="popup-actions">
          <div className="popup-button">
            <Button type="button" className="outline" title="Cancel" onClick={_handleClose}>
              <span className="ellipsis">{mui["_cancel"]}</span>
            </Button>
          </div>
          <div className="popup-button">
            <Button type="submit" className="primary" title="Confirm" onClick={handleConfirm}>
              <span className="ellipsis">{mui["_select"]}</span>
            </Button>
          </div>
        </div>
      </div>
    </Popup>
  );
};

export default CalendarPicker;

type ControlFieldProps = {
  spec: ControlSpec;
  value: number;
  onChange: (next: number) => void;
};

const ControlField = ({ spec, value, onChange }: ControlFieldProps) => {
  if (spec.kind === "preset-chips") {
    const presets = spec.presets ?? [];
    return (
      <div className="calendar-control-field">
        <span className="calendar-control-label">{spec.label}</span>
        <div className="calendar-control-chips">
          {presets.map((preset) => (
            <button key={preset} type="button" className={`calendar-control-chip${value === preset ? " active" : ""}`} onClick={() => onChange(preset)}>
              {preset}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (spec.kind === "number") {
    return (
      <div className="calendar-control-field">
        <span className="calendar-control-label">{spec.label}</span>
        <input
          type="number"
          className="calendar-control-number"
          value={value}
          min={spec.min}
          max={spec.max}
          onChange={(e) => {
            const n = Number(e.currentTarget.value);
            if (!Number.isNaN(n)) onChange(n);
          }}
        />
      </div>
    );
  }

  return null;
};
