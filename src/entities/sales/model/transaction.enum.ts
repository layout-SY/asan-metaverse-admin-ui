export const TRANSACTION_ACTIONS = {
  INVEST: "INVEST",
  PURCHASE: "PURCHASE",
  SUGGEST: "SUGGEST",
  VOTE: "VOTE",
} as const;
export type TRANSACTION_ACTIONS = (typeof TRANSACTION_ACTIONS)[keyof typeof TRANSACTION_ACTIONS];

export const TRANSACTION_ACTION_LABELS = {
  INVEST: "_transaction_action_invest",
  PURCHASE: "_transaction_action_purchase",
  SUGGEST: "_transaction_action_suggest",
  VOTE: "_transaction_action_vote",
} as const;
export type TRANSACTION_ACTION_LABELS = (typeof TRANSACTION_ACTION_LABELS)[keyof typeof TRANSACTION_ACTION_LABELS];

export const TRANSACTION_METHODS = {
  APPLE: "APPLE",
  GOOGLE: "GOOGLE",
  PAYPAL: "PAYPAL",
  STRIPE: "STRIPE",
} as const;
export type TRANSACTION_METHODS = (typeof TRANSACTION_METHODS)[keyof typeof TRANSACTION_METHODS];

export const TRANSACTION_METHOD_LABELS = {
  APPLE: "Apple",
  GOOGLE: "Google",
  PAYPAL: "Paypal",
  STRIPE: "Stripe",
} as const;
export type TRANSACTION_METHOD_LABELS = (typeof TRANSACTION_METHOD_LABELS)[keyof typeof TRANSACTION_METHOD_LABELS];

export const TRANSACTION_STATUS = {
  CANCELED: "CANCELED",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  PENDING: "PENDING",
} as const;
export type TRANSACTION_STATUS = (typeof TRANSACTION_STATUS)[keyof typeof TRANSACTION_STATUS];

export const TRANSACTION_STATUS_LABELS = {
  CANCELED: "_transaction_status_canceled",
  COMPLETED: "_transaction_status_completed",
  FAILED: "_transaction_status_failed",
  PENDING: "_transaction_status_pending",
} as const;
export type TRANSACTION_STATUS_LABELS = (typeof TRANSACTION_STATUS_LABELS)[keyof typeof TRANSACTION_STATUS_LABELS];

export const TRANSACTION_TYPES = {
  DEDUCT: "DEDUCT",
  RECHARGE: "RECHARGE",
  REDEEM: "REDEEM",
  REWARD: "REWARD",
} as const;
export type TRANSACTION_TYPES = (typeof TRANSACTION_TYPES)[keyof typeof TRANSACTION_TYPES];

export const TRANSACTION_TYPE_LABELS = {
  DEDUCT: "_deduct",
  RECHARGE: "_recharge",
  REDEEM: "_redeem",
  REWARD: "_reward",
} as const;
export type TRANSACTION_TYPE_LABELS = (typeof TRANSACTION_TYPE_LABELS)[keyof typeof TRANSACTION_TYPE_LABELS];
