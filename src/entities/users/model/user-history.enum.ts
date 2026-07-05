export const USER_HISTORY_DURATIONS = {
  DAY: "DAY",
  WEEK: "WEEK",
  MONTH: "MONTH",
} as const;
export type USER_HISTORY_DURATIONS = (typeof USER_HISTORY_DURATIONS)[keyof typeof USER_HISTORY_DURATIONS];

export const USER_HISTORY_DURATION_LABELS = {
  DAY: "_filter_duration_day",
  WEEK: "_filter_duration_seven_days_before",
  MONTH: "_filter_duration_thirty_days_before",
} as const;
export type USER_HISTORY_DURATION_LABELS = (typeof USER_HISTORY_DURATION_LABELS)[keyof typeof USER_HISTORY_DURATION_LABELS];
