import type { DaoAuthorDto } from "~/shared/api/common/dto";

/** 제안 카테고리 */
export type DaoProposalCategory = "POLICY" | "BUSINESS" | "ECONOMY" | "ETC";

/** 패스 레벨 */
export type DaoPassLevel = 1 | 2 | 3;

/** 지갑 연결 상태 */
export type DaoWalletLinkStatus = "ACTIVE" | "REVOKED";

/** 제안 상태 */
export type DaoProposalStatus =
  | "PENDING_REVIEW"
  | "ACTIVE"
  | "FINALIZING"
  | "PASSED"
  | "REJECTED"
  | "REJECTED_ADMIN"
  | "REJECTED_ABUSIVE"
  | "CANCELED"
  | "EXECUTED"
  | "EXECUTE_FAILED"
  | "DELETED";

/** 제안 검토 상태 */
export type DaoProposalReviewStatus = "PENDING_REVIEW" | "APPROVE" | "REJECT" | "REJECTED_ABUSIVE";

/** 목록 탭 */
export type DaoProposalListTab = "ONGOING" | "ENDED" | "PENDING" | "ALL";

/** 정렬 방식 */
export type DaoProposalSort = "LATEST" | "ENDING_SOON";

/** 토론 정렬 방식 */
export type DaoDiscussionSort = "HOT" | "LATEST" | "VIEW";

/** 검색 기준 (제안/토론 게시글 등) */
export type DaoSearchBy = "TITLE" | "AUTHOR";

/** 검색 기준 (댓글 도메인) */
export type DaoCommentSearchBy = "TITLE" | "AUTHOR";

/** 투표 선택 */
export type DaoVoteChoice = "YES" | "NO" | "ABSTAIN";

/** 신고 처리 액션 */
export type DaoReportAction = "RESOLVE" | "REJECT";

/** 모더레이션 액션 */
export type DaoModerationAction = "HIDE" | "RESTORE";

/** 보이스룸 상태 */
export type DaoVoiceRoomStatus = "OPEN" | "CLOSED";

/** 신고 대상 타입 */
export type DaoReportTargetType = "POST" | "COMMENT";

/** 토론 상태 */
export type DaoDiscussionStatus = "ACTIVE" | "HIDDEN" | "DELETED" | "REPORTED";

/** 신고 상태 */
export type DaoReportStatus = "PENDING" | "RESOLVED" | "REJECTED";

/** 감사 액터 타입 */
export type DaoAuditActorType = "USER" | "ADMIN" | "SYSTEM" | "INTERNAL";

/** 제안 이미지 */
export interface DaoProposalImageDto {
  id?: number;
  imageUrl: string;
  sortOrder: number;
}

/** 제안 작성자 */
export type { DaoAuthorDto };
