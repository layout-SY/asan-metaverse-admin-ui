export const RESPONSE_CODES = {
  FAIL: 0,
  SUCCESS: 1,
} as const;
export type RESPONSE_CODES = (typeof RESPONSE_CODES)[keyof typeof RESPONSE_CODES];
