export const FAQ_TYPES = {
  ACCOUNT_RELATED: "ACCOUNT_RELATED",
  USER_GUIDE: "USER_GUIDE",
  // USER_SIGNUP: "USER_SIGNUP",
  // USER_INFO: "USER_INFO",
  INSTALL_PLAY: "INSTALL_PLAY",
  PURCHASE_REFUND: "PURCHASE_REFUND",
  REPORT_SANCTION: "REPORT_SANCTION",
  EVENT: "EVENT",
  BUG_ERROR: "BUG_ERROR",
  ETC: "ETC",
} as const;
export type FAQ_TYPES = (typeof FAQ_TYPES)[keyof typeof FAQ_TYPES];

export const FAQ_TYPE_LABELS = {
  ACCOUNT_RELATED: "_faq_type_account_related",
  USER_GUIDE: "_faq_type_user_guide",
  // USER_SIGNUP: "_faq_type_user_signup",
  // USER_INFO: "_faq_type_user_info",
  INSTALL_PLAY: "_faq_type_install_play",
  PURCHASE_REFUND: "_faq_type_purchase_refund",
  REPORT_SANCTION: "_faq_type_report_sanction",
  EVENT: "_faq_type_event",
  BUG_ERROR: "_faq_type_bug_error",
  ETC: "_faq_type_etc",
} as const;
export type FAQ_TYPE_LABELS = (typeof FAQ_TYPE_LABELS)[keyof typeof FAQ_TYPE_LABELS];
