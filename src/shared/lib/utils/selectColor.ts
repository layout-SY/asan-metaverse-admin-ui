export const AUTHOR_AVATAR_COLORS = [
  { bg: "#d1fae5", text: "#065f46" },
  { bg: "#dbeafe", text: "#1e40af" },
  { bg: "#e0e7ff", text: "#3730a3" },
  { bg: "#fce7f3", text: "#9d174d" },
  { bg: "#fef3c7", text: "#92400e" },
  { bg: "#ffe4e6", text: "#9f1239" },
  { bg: "#f3e8ff", text: "#6b21a8" },
  { bg: "#ccfbf1", text: "#134e4a" },
  { bg: "#fef9c3", text: "#713f12" },
  { bg: "#e0f2fe", text: "#075985" },
] as const;

export const THEME_COLOR_KEYS = ["blue", "green", "red", "orange", "gray"] as const;

export type ThemeColorKey = (typeof THEME_COLOR_KEYS)[number];

const normalizeNumericId = (value?: number | null) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }

  return Math.abs(Math.trunc(value));
};

export const getColorIndexByNumericId = (value: number | null | undefined, paletteLength: number) => {
  const normalizedId = normalizeNumericId(value);

  if (!paletteLength) {
    return 0;
  }

  return normalizedId % paletteLength;
};

export const getThemeColorKeyByNumericId = (value?: number | null): ThemeColorKey => {
  return THEME_COLOR_KEYS[getColorIndexByNumericId(value, THEME_COLOR_KEYS.length)];
};

// Backward compatible aliases
export const DAO_THEME_COLOR_KEYS = THEME_COLOR_KEYS;
export type DaoThemeColorKey = ThemeColorKey;

export const getAuthorAvatarColorIndexByAuthorId = (authorId?: number | null) => {
  return getColorIndexByNumericId(authorId, AUTHOR_AVATAR_COLORS.length);
};

export const getAuthorAvatarColorByAuthorId = (authorId?: number | null) => {
  return AUTHOR_AVATAR_COLORS[getAuthorAvatarColorIndexByAuthorId(authorId)];
};
