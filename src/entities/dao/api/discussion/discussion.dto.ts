import { type NullableKeywordByQueryDto, type PageSizeQueryDto, type PaginationDto } from "~/shared/api/common/dto";
import { type DaoAuthorDto, type DaoCommentSearchBy, type DaoDiscussionSort, type DaoDiscussionStatus, type DaoModerationAction, type DaoSearchBy } from "../shared/shared.dto";

/** 12) 토론 게시글 목록 조회 - 쿼리 */
export interface GetDaoDiscussionPostsQueryDto extends PageSizeQueryDto, NullableKeywordByQueryDto<DaoSearchBy> {
  sort: DaoDiscussionSort;
}

/** 12) 토론 게시글 목록 조회 - 응답 항목 */
export interface GetDaoDiscussionPostsListItemDto {
  proposalId: number;
  title: string;
  postId: number;
  postTitle: string;
  author: DaoAuthorDto;
  commentCount: number;
  createdAt: string;
  status: DaoDiscussionStatus;
  reportCount: number;
}

/** 12) 토론 게시글 목록 조회 - 응답 */
export interface GetDaoDiscussionPostsResponseDto {
  content: GetDaoDiscussionPostsListItemDto[];
  pagination: PaginationDto;
}

/** 13) 토론 게시글 작성 - 요청 */
export interface CreateDaoDiscussionPostRequestDto {
  userId: number;
  title: string;
  content: string;
}

/** 13) 토론 게시글 작성 - 응답 */
export interface CreateDaoDiscussionPostResponseDto {
  postId: number;
  proposalId: number;
  createdAt: string;
}

export interface GetDaoDiscussionPostDetail {
  proposalId: number;
  postId: number;
  title: string;
  author: DaoAuthorDto;
  viewCount: number;
  likes: number;
  content: string;
  proposalTitle: string;
  reportCount: number;
  createdAt: string;
  status: DaoDiscussionStatus;
}

export interface DeleteDaoDiscussionPostResponseDto {
  postId: number;
  deleted: boolean;
}

/** 14) 토론 댓글 작성 - 요청 */
export interface CreateDaoDiscussionCommentRequestDto {
  userId: number;
  postId: number;
  parentCommentId?: number;
  content: string;
}

/** 14) 토론 댓글 작성 - 응답 */
export interface CreateDaoDiscussionCommentResponseDto {
  commentId: number;
  postId: number;
  createdAt: string;
}

export interface DeleteDaoDiscussionCommentResponseDto {
  commentId: number;
  deleted: boolean;
}

export interface GetDaoDiscussionPostCommentsQueryDto extends PageSizeQueryDto, NullableKeywordByQueryDto<DaoCommentSearchBy> {}

export interface GetDaoDiscussionPostCommentsResponseDto {
  content: GetDaoDiscussionPostCommentsListItemDto[];
  pagination: PaginationDto;
}

export interface GetDaoDiscussionPostCommentsListItemDto {
  commentId: number;
  parentId: number;
  author: DaoAuthorDto;
  content: string;
  status: DaoDiscussionStatus;
  reportCount: number;
  childComments: GetDaoDiscussionPostCommentsListItemDto[];
  createdAt: string;
  deletedAt: string;
}

/** 17) 토론 게시글 숨김/복구 - 요청 */
export interface PatchDaoDiscussionPostsModerationRequestDto {
  action: DaoModerationAction;
  reason?: string;
}

/** 17) 토론 게시글 숨김/복구 - 응답 */
export interface PatchDaoDiscussionPostsModerationResponseDto {
  postId: number;
  status: DaoDiscussionStatus;
  updatedAt: string;
}

/** 18) 토론 댓글 숨김/복구 - 요청 */
export interface PatchDaoDiscussionCommentsModerationRequestDto {
  action: DaoModerationAction;
}

/** 18) 토론 댓글 숨김/복구 - 응답 */
export interface PatchDaoDiscussionCommentsModerationResponseDto {
  commentId: number;
  status: DaoDiscussionStatus;
  updatedAt: string;
}
