export const NEWS_COMMENT_DELETED_BY = {
  USER: "USER",
  ADMIN: "ADMIN",
} as const;
export type NEWS_COMMENT_DELETED_BY = (typeof NEWS_COMMENT_DELETED_BY)[keyof typeof NEWS_COMMENT_DELETED_BY];

export const NEWS_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;
export type NEWS_STATUS = (typeof NEWS_STATUS)[keyof typeof NEWS_STATUS];

export const NEWS_STATUS_LABELS = {
  DRAFT: "_news_status_draft",
  PUBLISHED: "_news_status_published",
  ARCHIVED: "_news_status_archived",
} as const;
export type NEWS_STATUS_LABELS = (typeof NEWS_STATUS_LABELS)[keyof typeof NEWS_STATUS_LABELS];

export const NEWS_TYPES = {
  ANNOUNCEMENT: "ANNOUNCEMENT",
  EVENT: "EVENT",
  UPDATE: "UPDATE",
  ETC: "ETC",
} as const;
export type NEWS_TYPES = (typeof NEWS_TYPES)[keyof typeof NEWS_TYPES];

export const NEWS_TYPE_LABELS = {
  ANNOUNCEMENT: "_news_type_announcement",
  EVENT: "_news_type_event",
  UPDATE: "_news_type_update",
  ETC: "_news_type_etc",
} as const;
export type NEWS_TYPE_LABELS = (typeof NEWS_TYPE_LABELS)[keyof typeof NEWS_TYPE_LABELS];
