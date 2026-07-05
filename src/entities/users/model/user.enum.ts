export const USER_STATUS = {
  ACTIVE: "ACTIVE",
  LOCKED: "LOCKED",
  PENDING: "PENDING",
  SUSPENDED: "SUSPENDED",
} as const;
export type USER_STATUS = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export const USER_STATUS_LABELS = {
  ACTIVE: "_user_status_active",
  LOCKED: "_user_status_locked",
  PENDING: "_user_status_pending",
  SUSPENDED: "_user_status_suspended",
} as const;
export type USER_STATUS_LABELS = (typeof USER_STATUS_LABELS)[keyof typeof USER_STATUS_LABELS];

export const USER_TYPES = {
  EMAIL: "EMAIL",
  WALLET: "WALLET",
} as const;
export type USER_TYPES = (typeof USER_TYPES)[keyof typeof USER_TYPES];

export const USER_TYPE_LABELS = {
  EMAIL: "Email",
  WALLET: "Wallet",
} as const;
export type USER_TYPE_LABELS = (typeof USER_TYPE_LABELS)[keyof typeof USER_TYPE_LABELS];
