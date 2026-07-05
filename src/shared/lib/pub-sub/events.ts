import { type CURRENCY_TYPES } from "~/shared/config/enums/currency.enum";

/**
 * 도메인-무지 전역 이벤트 계약.
 * 도메인 타입이 필요한 이벤트는 이 인터페이스를 각 레이어(entities/features)에서
 * `declare module "~/shared/lib/pub-sub/events"` 선언 병합으로 확장한다.
 * (예: features/calendar-picker, entities/dao)
 */
export interface PubSubEvents {
  "close-modal": undefined;

  "open-image": string;

  "open-image-upload-popup": { instructions: string[]; callback: (event: { file: File }) => void };
  "close-image-upload-popup": undefined;

  "open-image-uploader-modal": undefined;
  "close-image-uploader-modal": undefined;

  "open-activity-settings": { mapType: string };
  "update-activity-settings": { mapType?: string };

  "read-user": number;
  "update-user-currency": { userId: number; currencyType: CURRENCY_TYPES; callback: Function };
  "suspend-user": { userId: number; callback: Function };
  "restore-user": { userId: number; callback: Function };
  "refresh-users": undefined;

  "open-select-items-popup": { itemIds: number[]; callback: Function };
  "open-select-users-popup": { userIds: number[]; callback: Function };

  "create-item": undefined;
  "read-item": number;
  "refresh-items": undefined;

  "create-item-category": { parentItemCategoryId?: number };
  "update-item-category": { itemCategoryId?: number; name: string; parentItemCategoryId?: number };
  "refresh-item-categories": undefined;

  // [videos-removed] "create-video": undefined;
  // [videos-removed] "read-video": number;
  // [videos-removed] "refresh-videos": undefined;
  // [videos-removed] "create-video-playlist": undefined;
  // [videos-removed] "read-video-playlist": number;
  // [videos-removed] "select-video-playlist-video": { videoIds: number[]; callback: Function };
  // [videos-removed] "refresh-video-playlist": undefined;

  "create-news": undefined;
  "read-news": number;
  "refresh-news": undefined;

  "read-attendance-event": number;
  "create-attendance-event": undefined;
  "refresh-event-attendance": undefined;

  "read-roulette-event": number;
  "create-roulette-event": undefined;
  "refresh-event-roulette": undefined;

  "create-faq": undefined;
  "read-faq": number;
  "refresh-faqs": undefined;

  "read-inquiry": number;
  "refresh-inquiries": undefined;

  // [ecommerce-removed] "read-ecommerce-product": number;
  // [ecommerce-removed] "refresh-ecommerce-products": undefined;

  "create-admin": undefined;
  "read-admin": number;
  "refresh-admins": undefined;

  // [parcel-removed] "open-send-parcel-popup": { users?: GetUsersResponseDto[]; items?: Partial<ItemDto>[] };
  // [parcel-removed] "close-send-parcel-popup": undefined;

  "open-proposal-detail-modal": { proposalId: number };

  "open-create-proposal-modal": undefined;
  "refresh-dao-proposals": undefined;

  "open-author-history-modal": { authorId: number };

  "open-discussion-post-detail-modal": { postId: number };
  // "open-discussion-comment-detail-modal" → entities/dao/model/pub-sub.events.ts (DaoDiscussionStatus 의존)

  "refresh-dao-proposals-discussion-posts-list": undefined;
  "refresh-dao-proposals-discussion-posts": undefined;

  "open-dao-pass-create-id-modal": undefined;
  "refresh-dao-pass-management": undefined;

  "open-proposal-audit-detail-modal": { proposalId: number };
  "refresh-dao-proposals-review-list": undefined;

  "open-user-statistics-top-ten-modal": { date: string };

  "open-dao-logs-body-modal": { title: string; body: string };

  "open-reason-prompt": {
    title: string;
    placeholder: string;
    submitLabel: string;
    cancelLabel: string;
    validation?: { minLength?: number; maxLength?: number };
    callback: (reason: string) => void;
  };
}
