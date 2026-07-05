export const CALL_TYPES = {
  GROUP: "GROUP",
  PRIVATE: "PRIVATE",
} as const;
export type CALL_TYPES = (typeof CALL_TYPES)[keyof typeof CALL_TYPES];

export const CALL_ROOM_TYPES = {
  HOTEL: "HOTEL",
  CAMPSITE: "CAMPSITE",
  SPACE: "SPACE",
  OFFICE: "OFFICE",
} as const;
export type CALL_ROOM_TYPES = (typeof CALL_ROOM_TYPES)[keyof typeof CALL_ROOM_TYPES];

export const CALL_STATUS = {
  RESERVED: "RESERVED",
  IN_PROGRESS: "IN_PROGRESS",
  ON_HOLD: "ON_HOLD",
  COMPLETED: "COMPLETED",
} as const;
export type CALL_STATUS = (typeof CALL_STATUS)[keyof typeof CALL_STATUS];
