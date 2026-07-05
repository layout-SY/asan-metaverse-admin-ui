import { type PageSizeQueryDto, type SortQueryDto } from "~/shared/api/common/dto";
import { type DaoAuthorDto, type DaoPassLevel, type DaoProposalCategory, type DaoProposalSort, type DaoProposalStatus, type DaoSearchBy, type DaoProposalImageDto } from "../shared/shared.dto";

/** 1) 제안 등록 - 요청 */
export interface CreateDaoProposalRequestDto {
  category: DaoProposalCategory;
  title: string;
  content: string;
  images?: string[];
  voteStartAt?: string;
  voteEndAt?: string;
}

/** 1) 제안 등록 - 응답 */
export interface CreateDaoProposalResponseDto {
  proposalId: number;
}

/** 2) 전체 거버넌스 제안 목록 조회 - 쿼리 */
export interface GetDaoProposalsQueryDto extends PageSizeQueryDto, SortQueryDto<DaoProposalSort> {
  status?: DaoProposalStatus;
  by?: DaoSearchBy;
  category?: DaoProposalCategory;
  search?: string;
}

/** 2) 전체 거버넌스 제안 목록 조회 - 응답 항목 */
export interface GetDaoProposalsListItemDto {
  proposalId: number;
  title: string;
  content: string;
  category: DaoProposalCategory;
  author: DaoAuthorDto;
  createdAt: string;
  voteStartAt: string;
  voteEndAt: string;
  yesCount: number;
  noCount: number;
  status: DaoProposalStatus;
  remainingSeconds: number;
}

/** 2) 전체 거버넌스 제안 목록 조회 - 응답 카운트 */
export interface GetDaoProposalsCountDto {
  item_amount: number;
  status_count: Partial<Record<DaoProposalStatus, number>>;
}

/** 2) 전체 거버넌스 제안 목록 조회 - 응답 페이지네이션 */
export interface GetDaoProposalsPaginationDto {
  page: number;
  totalPage: number;
}

/** 2) 전체 거버넌스 제안 목록 조회 - 응답 */
export interface GetDaoProposalsResponseDto {
  content: GetDaoProposalsListItemDto[];
  count: GetDaoProposalsCountDto;
  pagination: GetDaoProposalsPaginationDto;
}

/** 4) 제안 상세 조회 - 요청 */
export interface UpdateDaoProposalQueryDto {
  title?: string;
  content?: string;
  minVotePassLevel?: DaoPassLevel;
  images?: DaoProposalImageDto[];
  voteStartAt?: string;
  voteEndAt?: string;
  category?: DaoProposalCategory;
}

/** 4) 제안 상세 조회 - 응답 */
export interface GetDaoProposalDetailResponseDto {
  proposalId: number;
  author: DaoAuthorDto;
  category: DaoProposalCategory;
  minVotePassLevel: DaoPassLevel;
  title: string;
  content: string;
  reason: string | null;
  images: DaoProposalImageDto[];
  status: DaoProposalStatus;
  reviewNote: string | null;
  voteStartAt: string;
  voteEndAt: string;
  createdAt: string;
  deletedAt?: string;
  yesCount: number;
  noCount: number;
  remainingSeconds: number;
}
