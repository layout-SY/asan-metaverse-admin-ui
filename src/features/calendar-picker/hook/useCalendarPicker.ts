/**
 * useCalendarPicker (L4 도메인 훅)
 *
 * - pubsub 이벤트 이름("open-calendar-picker", "close-calendar-picker")을 캡슐화한다.
 * - 사용처는 pubsub 채널을 모르고, behaviors(정책) + onConfirm(의도)만 주입한다.
 *
 * 의존:
 *  - ~/shared/lib/pub-sub (pubsub 채널)
 *  - ./types (DateRange, CalendarBehaviors)
 */

import usePubSub from "~/shared/lib/pub-sub";

import type { CalendarBehaviors, DateRange } from "../model/types";

type Options = {
  initialRange?: Partial<DateRange>;
  behaviors: CalendarBehaviors;
  onConfirm: (range: DateRange) => void;
};

export const useCalendarPicker = (opts: Options) => {
  const { pubsub } = usePubSub();

  const open = () => {
    pubsub.publish("open-calendar-picker", {
      startDate: opts.initialRange?.startDate ?? "",
      endDate: opts.initialRange?.endDate ?? "",
      behaviors: opts.behaviors,
      callback: opts.onConfirm,
    });
  };

  const close = () => pubsub.publish("close-calendar-picker");

  return { open, close };
};
