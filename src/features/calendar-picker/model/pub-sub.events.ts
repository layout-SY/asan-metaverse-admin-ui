import type { CalendarBehaviors } from "./types";

/**
 * calendar-picker feature가 소유하는 pub/sub 이벤트 계약.
 * shared/lib/pub-sub 는 CalendarBehaviors 를 알지 못하며, 이 선언 병합으로만 확장된다.
 */
declare module "~/shared/lib/pub-sub/events" {
  interface PubSubEvents {
    "open-calendar-picker": {
      startDate?: string;
      endDate?: string;
      behaviors: CalendarBehaviors;
      callback: (event: { startDate: string; endDate: string }) => void;
    };
    "close-calendar-picker": undefined;
  }
}
