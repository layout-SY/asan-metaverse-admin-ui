import { type OptionalPageSizeQueryDto, type PaginationDto, type SortQueryDto } from "~/shared/api/common/dto";
import { type DaoProposalSort, type DaoProposalStatus, type DaoVoteChoice } from "../shared/shared.dto";

/** 6) 진행중/종료 투표 목록 조회 - 쿼리 */
export interface GetDaoVotesQueryDto extends OptionalPageSizeQueryDto, SortQueryDto<DaoProposalSort> {
  status?: DaoProposalStatus;
  onlyMineUserId?: number;
}

/** 6) 진행중/종료 투표 목록 조회 - 응답 항목 */
export interface GetDaoVotesListItemDto {
  proposalId: number;
  title: string;
  status: DaoProposalStatus;
  yesCount: number;
  noCount: number;
  voteEndAt: string;
}

/** 6) 진행중/종료 투표 목록 조회 - 응답 */
export interface GetDaoVotesResponseDto {
  content: GetDaoVotesListItemDto[];
  pagination: PaginationDto;
}

/** 7) 안건 투표 상세 결과 조회 - 응답 */
export interface GetDaoVoteResultResponseDto {
  proposalId: number;
  status: DaoProposalStatus;
  voteStartDate: string;
  voteEndDate: string;
  result: {
    yesCount: number;
    noCount: number;
    yesPower: string;
    noPower: string;
  };
  finalizedAt: string;
}

/** 8) 특정 제안 투표 참여 - 요청 */
export interface CreateDaoVoteRequestDto {
  userId: number;
  choice: DaoVoteChoice;
  signatureHash?: string;
}

/** 8) 특정 제안 투표 참여 - 응답 */
export interface CreateDaoVoteResponseDto {
  proposalId: number;
  userId: number;
  choice: DaoVoteChoice;
  votePower: string;
  votedAt: string;
}

/** 9) 투표 수동 종료 - 요청 */
export interface CreateCloseDaoVoteRequestDto {
  reason?: string;
}

export interface CreateForceEndDaoVoteRequestDto {
  reason?: string;
}

/** 9) 투표 수동 종료 - 응답 */
export interface CreateCloseDaoVoteResponseDto {
  proposalId: number;
  newStatus: DaoProposalStatus;
  closedAt: string;
}
