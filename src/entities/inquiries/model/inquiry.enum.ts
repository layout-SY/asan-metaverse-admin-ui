export const INQUIRY_CUSTOMER_TYPES = {
  USER: "USER",
  GUEST: "GUEST",
} as const;
export type INQUIRY_CUSTOMER_TYPES = (typeof INQUIRY_CUSTOMER_TYPES)[keyof typeof INQUIRY_CUSTOMER_TYPES];

export const INQUIRY_CUSTOMER_TYPE_LABELS = {
  USER: "_inquiry_customer_type_user",
  GUEST: "_inquiry_customer_type_guest",
} as const;
export type INQUIRY_CUSTOMER_TYPE_LABELS = (typeof INQUIRY_CUSTOMER_TYPE_LABELS)[keyof typeof INQUIRY_CUSTOMER_TYPE_LABELS];

export const INQUIRY_TYPE_CODES = {
  USER_GUIDE: "USER_GUIDE",
  USER_SIGNUP: "USER_SIGNUP",
  USER_PROFILE: "USER_PROFILE",
  PURCHASE_REFUND: "PURCHASE_REFUND",
  REPORT_SANCTION: "REPORT_SANCTION",
  INSTALL_PLAY: "INSTALL_PLAY",
  EVENT: "EVENT",
  BUG_ERROR: "BUG_ERROR",
  LOGIN_FAIL: "LOGIN_FAIL",
  NON_MEMBER: "NON_MEMBER",
  ETC: "ETC",
  MC_RELATED: "MC_RELATED",
} as const;
export type INQUIRY_TYPE_CODES = (typeof INQUIRY_TYPE_CODES)[keyof typeof INQUIRY_TYPE_CODES];

export const INQUIRY_TYPE_CODE_LABELS = {
  USER_GUIDE: "_inquiry_type_code_user_guide",
  USER_SIGNUP: "_inquiry_type_code_user_signup",
  USER_PROFILE: "_inquiry_type_code_user_profile",
  PURCHASE_REFUND: "_inquiry_type_code_purchase_refund",
  REPORT_SANCTION: "_inquiry_type_code_report_sanction",
  INSTALL_PLAY: "_inquiry_type_code_install_play",
  EVENT: "_inquiry_type_code_event",
  BUG_ERROR: "_inquiry_type_code_bug_error",
  LOGIN_FAIL: "_inquiry_type_code_login_fail",
  NON_MEMBER: "_inquiry_type_code_non_member",
  ETC: "_inquiry_type_code_etc",
  MC_RELATED: "_inquiry_type_code_mc_related",
} as const;
export type INQUIRY_TYPE_CODE_LABELS = (typeof INQUIRY_TYPE_CODE_LABELS)[keyof typeof INQUIRY_TYPE_CODE_LABELS];

export const INQUIRY_STATUS = {
  OPEN: "OPEN",
  IN_PROGRESS: "IN_PROGRESS",
  RESOLVED: "RESOLVED",
  CLOSED: "CLOSED",
} as const;
export type INQUIRY_STATUS = (typeof INQUIRY_STATUS)[keyof typeof INQUIRY_STATUS];

export const INQUIRY_MESSAGE_SENDER_TYPES = {
  CUSTOMER: "CUSTOMER",
  ADMIN: "ADMIN",
} as const;
export type INQUIRY_MESSAGE_SENDER_TYPES = (typeof INQUIRY_MESSAGE_SENDER_TYPES)[keyof typeof INQUIRY_MESSAGE_SENDER_TYPES];
