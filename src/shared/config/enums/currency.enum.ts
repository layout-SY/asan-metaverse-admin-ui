export const CURRENCY_TYPES = {
  SORIA: "SORIA",
  SORIA_PLUS: "SORIA_PLUS",
  POINT: "POINT",
  AP: "AP",
  DP: "DP",
  SGD: "SGD",
  USD: "USD",
} as const;
export type CURRENCY_TYPES = (typeof CURRENCY_TYPES)[keyof typeof CURRENCY_TYPES];

export const CURRENCY_TYPE_LABELS = {
  SORIA: "_soria",
  SORIA_PLUS: "_soria_plus",
  POINT: "_point",
  AP: "_ap",
  DP: "_dp",
  SGD: "_sgd",
  USD: "_usd",
} as const;
export type CURRENCY_TYPE_LABELS = (typeof CURRENCY_TYPE_LABELS)[keyof typeof CURRENCY_TYPE_LABELS];
