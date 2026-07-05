import { type KeywordByQueryDto, type OptionalPageSizeQueryDto, type SortQueryDto } from "~/shared/api/common/dto";
import {
  type DaoAuthorDto,
  type DaoPassLevel,
  type DaoProposalCategory,
  type DaoProposalReviewStatus,
  type DaoProposalSort,
  type DaoProposalStatus,
  type DaoSearchBy,
  type DaoProposalImageDto,
} from "../shared/shared.dto";

/** 3) 검토 대기/완료 제안 목록 조회 - 쿼리 */
export interface GetDaoProposalsReviewQueryDto extends OptionalPageSizeQueryDto, KeywordByQueryDto<DaoSearchBy>, SortQueryDto<DaoProposalSort> {
  action?: DaoProposalReviewStatus;
  category?: DaoProposalCategory;
}

/** 3) 검토 대기/완료 제안 목록 조회 - 응답 항목 */
export interface GetDaoProposalsReviewListItemDto {
  proposalId: number;
  author: DaoAuthorDto;
  category: DaoProposalCategory;
  title: string;
  action: DaoProposalReviewStatus;
  createdAt: string;
}

/** 5) 제안 승인/반려 처리 - 요청 */
export interface CreateDaoProposalReviewQueryDto {
  action: DaoProposalReviewStatus;
  reason?: string;
}

/** 5) 제안 승인/반려 처리 - 응답 */
export interface CreateDaoProposalReviewResponseDto {
  proposalId: number;
  status: DaoProposalStatus;
  action: DaoProposalReviewStatus;
  author: DaoAuthorDto;
  voteStartAt: string;
  voteEndAt: string;
  rewardAmount: number;
  reviewedAt: string;
}

export interface GetDaoProposalReviewDetailResponseDto {
  proposalId: number;
  author: DaoAuthorDto;
  category: DaoProposalCategory;
  action: DaoProposalReviewStatus;
  minVotePassLevel: DaoPassLevel;
  title: string;
  content: string;
  images: DaoProposalImageDto[];
  reviewNote: string | null;
  createdAt: string;
}
