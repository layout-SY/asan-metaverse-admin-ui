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
      /**
       * 호출자가 날짜 선택 정책을 주입하는 슬롯.
       * calendar-picker 는 정책의 내부를 모르며 behaviors.onSelectDate 호출만 수행한다.
       */
      behaviors: CalendarBehaviors;
      callback: (event: { startDate: string; endDate: string }) => void;
    };
    "close-calendar-picker": undefined;
  }
}
