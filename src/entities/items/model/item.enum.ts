export const ITEM_GENDERS = {
  NONE: 0,
  MAN: 1,
  WOMAN: 2,
} as const;
export type ITEM_GENDERS = (typeof ITEM_GENDERS)[keyof typeof ITEM_GENDERS];

export const ITEM_GENDER_LABELS = {
  [ITEM_GENDERS.NONE]: "_item_gender_none",
  [ITEM_GENDERS.MAN]: "_item_gender_man",
  [ITEM_GENDERS.WOMAN]: "_item_gender_woman",
} as const;

export const ITEM_STATUS = {
  PENDING: "PENDING",
  ON_SALE: "ON_SALE",
  ON_HOLD: "ON_HOLD",
  END_SALE: "END_SALE",
} as const;
export type ITEM_STATUS = (typeof ITEM_STATUS)[keyof typeof ITEM_STATUS];

export const ITEM_STATUS_LABELS = {
  PENDING: "_item_status_pending",
  ON_SALE: "_item_status_on_sale",
  ON_HOLD: "_item_status_on_hold",
  END_SALE: "_item_status_end_sale",
} as const;
export type ITEM_STATUS_LABELS = (typeof ITEM_STATUS_LABELS)[keyof typeof ITEM_STATUS_LABELS];
