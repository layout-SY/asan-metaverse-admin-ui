import type { DaoAuthorDto } from "~/shared/api/common/dto";
import type { DaoProposalCategory, DaoProposalReviewStatus, GetDaoLogsHistoryListItemDto, GetDaoProposalsListItemDto } from "~/entities/dao/api/dao.dto";
// [nft-removed] dao/nft 슬라이스 제거로 주석 처리
// import type { DaoQuestRewardAction } from "~/entities/dao/api/nft/nft.dto";

// export interface DaoGetProposalsTableRow extends GetDaoProposalsListItemDto {}

export interface DaoGetProposalsReviewTableRow {
  id: number;
  author: DaoAuthorDto;
  category: DaoProposalCategory;
  title: string;
  action: DaoProposalReviewStatus;
  createdAt: string;
}

// [nft-removed] quest-reward(nft) 제거로 주석 처리
// export interface GetDaoQuestRewardTableRow {
//   id: number;
//   action: DaoQuestRewardAction;
//   amount: number;
//   createAt: string;
// }

// export interface DaoLogsHistoryTableRow extends GetDaoLogsHistoryListItemDto {}
