import { type DateRangeQueryDto, type KeywordByQueryDto, type OptionalPageSizeQueryDto, type PaginationDto } from "~/shared/api/common/dto";
import { type DaoProposalCategory, type DaoProposalStatus, type DaoReportAction, type DaoReportStatus, type DaoReportTargetType, type DaoSearchBy } from "../shared/shared.dto";

/** 15) 신고 목록 조회 - 쿼리 */
export interface GetDaoReportsQueryDto extends OptionalPageSizeQueryDto, KeywordByQueryDto<DaoSearchBy>, DateRangeQueryDto {
  status?: DaoProposalStatus;
  category?: DaoProposalCategory;
}

/** 15) 신고 목록 조회 - 응답 항목 */
export interface GetDaoReportsListItemDto {
  reportId: number;
  targetType: DaoReportTargetType;
  targetId: number;
  reason: string;
  status: DaoReportStatus;
  createdAt: string;
}

/** 15) 신고 목록 조회 - 응답 */
export interface GetDaoReportsResponseDto {
  content: GetDaoReportsListItemDto[];
  pagination: PaginationDto;
}

/** 16) 신고 처리 - 요청 */
export interface PatchDaoDiscussionReportRequestDto {
  action: DaoReportAction;
}

/** 16) 신고 처리 - 응답 */
export interface PatchDaoDiscussionReportResponseDto {
  reportId: number;
  status: DaoReportStatus;
  resolvedAt: string;
}
