/**
 * useCalendarPicker (L4 도메인 훅)
 *
 * - pubsub 이벤트 이름("open-calendar-picker", "close-calendar-picker")을 캡슐화한다.
 * - 사용처는 pubsub 채널을 모르고, behaviors(정책) + onConfirm(의도)만 주입한다.
 *
 * 의존:
 *  - ~/shared/lib/pub-sub (pubsub 채널)
 *  - ../types (DateRange, CalendarBehaviors)
 */

import usePubSub from "~/shared/lib/pub-sub";

import type { CalendarBehaviors, DateRange } from "../types";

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

  // close는 컴포넌트가 handleConfirm 내부에서 자동 호출(Phase 1).
  // 사용처가 강제 닫아야 하는 예외 상황에서만 사용.
  const close = () => pubsub.publish("close-calendar-picker");

  return { open, close };
};
