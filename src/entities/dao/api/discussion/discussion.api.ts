import { type AxiosInstance } from "axios";
import { createApiClient } from "~/shared/api/api-client";
import { customConfig } from "~/shared/api/axios.interface";
import type { ApiResult } from "~/shared/api/common/api-result";
import { type TableApiResponseDto } from "~/shared/api/common/dto";
import { type DaoProposalStatus } from "../shared/shared.dto";
import {
  type CreateDaoDiscussionCommentRequestDto,
  type CreateDaoDiscussionCommentResponseDto,
  type CreateDaoDiscussionPostRequestDto,
  type CreateDaoDiscussionPostResponseDto,
  type GetDaoDiscussionPostCommentsListItemDto,
  type GetDaoDiscussionPostCommentsQueryDto,
  type GetDaoDiscussionPostDetail,
  type GetDaoDiscussionPostsListItemDto,
  type GetDaoDiscussionPostsQueryDto,
  type GetDaoDiscussionPostsResponseDto,
  type PatchDaoDiscussionCommentsModerationRequestDto,
  type PatchDaoDiscussionPostsModerationRequestDto,
} from "./discussion.dto";

const RESOURCE = "/v1/dao";

// PR-3 (Section 3 파일럿) 이후 본 도메인은 ApiResult 정식 계약을 노출한다.
// 호출부는 `result.success` 분기로 성공/실패를 처리한다 (legacy throw 어댑터 제거).
export const createDaoDiscussionApi = (instance: AxiosInstance) => {
  const client = createApiClient(instance);

  return {
    getDaoProposalsDiscussionPosts: (
      params: GetDaoDiscussionPostsQueryDto,
    ): Promise<ApiResult<TableApiResponseDto<GetDaoDiscussionPostsListItemDto, DaoProposalStatus>>> =>
      client.get<TableApiResponseDto<GetDaoDiscussionPostsListItemDto, DaoProposalStatus>>(`${RESOURCE}/proposals/discussion/posts`, {
        params,
        ...customConfig,
      }),

    getDaoProposalDiscussionPosts: (
      proposalId: number,
      params: GetDaoDiscussionPostsQueryDto,
    ): Promise<ApiResult<GetDaoDiscussionPostsResponseDto>> =>
      client.get<GetDaoDiscussionPostsResponseDto>(`${RESOURCE}/proposals/${proposalId}/discussion/posts`, {
        params,
        ...customConfig,
      }),

    createDaoProposalDiscussionPost: (
      proposalId: number,
      payload: CreateDaoDiscussionPostRequestDto,
    ): Promise<ApiResult<CreateDaoDiscussionPostResponseDto>> =>
      client.post<CreateDaoDiscussionPostResponseDto, CreateDaoDiscussionPostRequestDto>(
        `${RESOURCE}/proposals/${proposalId}/discussion/posts`,
        payload,
        { ...customConfig },
      ),

    getDaoProposalDiscussionPostDetail: (postId: number): Promise<ApiResult<GetDaoDiscussionPostDetail>> =>
      client.get<GetDaoDiscussionPostDetail>(`${RESOURCE}/proposals/discussion/posts/${postId}`, { ...customConfig }),

    updateDaoProposalDiscussionPostModeration: (
      postId: number,
      payload: PatchDaoDiscussionPostsModerationRequestDto,
    ): Promise<ApiResult<void>> =>
      client.patch<void, PatchDaoDiscussionPostsModerationRequestDto>(`${RESOURCE}/discussion/posts/${postId}/moderation`, payload, {
        ...customConfig,
      }),

    deleteDaoProposalDiscussionPost: (postId: number): Promise<ApiResult<void>> =>
      client.delete<void>(`${RESOURCE}/proposals/discussion/posts/${postId}`, { ...customConfig }),

    getDaoDiscussionPostComments: (
      postId: number,
      params: GetDaoDiscussionPostCommentsQueryDto,
    ): Promise<ApiResult<TableApiResponseDto<GetDaoDiscussionPostCommentsListItemDto>>> =>
      client.get<TableApiResponseDto<GetDaoDiscussionPostCommentsListItemDto>>(`${RESOURCE}/discussion/posts/${postId}/comments`, {
        params,
        ...customConfig,
      }),

    createDaoDiscussionComment: (
      payload: CreateDaoDiscussionCommentRequestDto,
    ): Promise<ApiResult<CreateDaoDiscussionCommentResponseDto>> =>
      client.post<CreateDaoDiscussionCommentResponseDto, CreateDaoDiscussionCommentRequestDto>(
        `${RESOURCE}/discussion/comments`,
        payload,
        { ...customConfig },
      ),

    deleteDaoDiscussionComment: (commentId: number): Promise<ApiResult<void>> =>
      client.delete<void>(`${RESOURCE}/discussion/comments/${commentId}`, { ...customConfig }),

    patchDaoDiscussionPostsModeration: (
      postId: number,
      payload: PatchDaoDiscussionPostsModerationRequestDto,
    ): Promise<ApiResult<void>> =>
      client.patch<void, PatchDaoDiscussionPostsModerationRequestDto>(`${RESOURCE}/discussion/posts/${postId}/moderation`, payload, {
        ...customConfig,
      }),

    patchDaoDiscussionCommentsModeration: (
      commentId: number,
      payload: PatchDaoDiscussionCommentsModerationRequestDto,
    ): Promise<ApiResult<void>> =>
      client.patch<void, PatchDaoDiscussionCommentsModerationRequestDto>(
        `${RESOURCE}/discussion/comments/${commentId}/moderation`,
        payload,
        { ...customConfig },
      ),
  };
};
