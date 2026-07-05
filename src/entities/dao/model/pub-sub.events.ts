import type { DaoDiscussionStatus } from "~/entities/dao/api/dao.dto";
import type { DaoAuthorDto } from "~/shared/api/common/dto";

type DiscussionCommentModalRow = {
  commentId: number;
  parentId: number;
  author: DaoAuthorDto;
  content: string;
  status: DaoDiscussionStatus;
  reportCount: number;
  childComments: DiscussionCommentModalRow[];
  createdAt: string;
  deletedAt: string;
  isChild?: boolean;
  rowKey?: string;
};

/**
 * dao entity가 소유하는 pub/sub 이벤트 계약.
 * shared/lib/pub-sub 는 DaoDiscussionStatus 를 알지 못하며, 이 선언 병합으로만 확장된다.
 */
declare module "~/shared/lib/pub-sub/events" {
  interface PubSubEvents {
    "open-discussion-comment-detail-modal": {
      commentId: number;
      postTitle: string;
      rows: DiscussionCommentModalRow[];
      onDelete: () => void;
    };
  }
}
