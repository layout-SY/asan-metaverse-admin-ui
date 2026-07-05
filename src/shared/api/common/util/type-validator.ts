export const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

export const toNumber = (value: unknown): number | null => {
  return typeof value === "number" ? value : null;
};

export const toBoolean = (value: unknown): boolean | null => {
  return typeof value === "boolean" ? value : null;
};

export const toString = (value: unknown): string | null => {
  return typeof value === "string" ? value : null;
};
