export const HISTORY_SOURCES = {
  GAME: "GAME",
  PAYMENT: "PAYMENT",
  POINT: "POINT",
  SORIA: "SORIA",
  SORIA_PLUS: "SORIA_PLUS",
} as const;
export type HISTORY_SOURCES = (typeof HISTORY_SOURCES)[keyof typeof HISTORY_SOURCES];

export const HISTORY_TARGETS = {
  GAME: "GAME",
  PAYMENT: "PAYMENT",
  POINT: "POINT",
  SORIA: "SORIA",
  SORIA_PLUS: "SORIA_PLUS",
} as const;
export type HISTORY_TARGETS = (typeof HISTORY_TARGETS)[keyof typeof HISTORY_TARGETS];

export const OS_TYPES = {
  ANDROID: "ANDROID",
  IOS: "IOS",
  WINDOWS: "WINDOWS",
} as const;
export type OS_TYPES = (typeof OS_TYPES)[keyof typeof OS_TYPES];

export const SCOPE = {
  ALL: "ALL",
  METAVERSE: "METAVERSE",
  WEB: "WEB",
} as const;
export type SCOPE = (typeof SCOPE)[keyof typeof SCOPE];

export const SCOPE_LABELS = {
  ALL: "_all",
  METAVERSE: "_metaverse",
  WEB: "_web",
} as const;
export type SCOPE_LABELS = (typeof SCOPE_LABELS)[keyof typeof SCOPE_LABELS];

export const DURATION_LABELS = {
  TODAY: "_filter_duration_day",
  SEVEN_DAYS_BEFORE: "_filter_duration_seven_days_before",
  THIRTY_DAYS_BEFORE: "_filter_duration_thirty_days_before",
  SIXTY_DAYS_BEFORE: "_filter_duration_sixty_days_before",
} as const;
export type DURATION_LABELS = (typeof DURATION_LABELS)[keyof typeof DURATION_LABELS];
