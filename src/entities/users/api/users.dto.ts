import { type OS_TYPES } from "~/shared/config/enums/common.enum";
import { type CURRENCY_TYPES } from "~/shared/config/enums/currency.enum";
// [nft-removed] import { type NFT_TYPES } from "~/enums/nft.enum";
import { type USER_STATUS, type USER_TYPES } from "~/entities/users/model/user.enum";
import type { DaoAuthorDto } from "~/shared/api/common/dto";

export interface GetUserListDto {
  type?: USER_TYPES;
  // [nft-removed] nftType?: NFT_TYPES;
  status?: USER_STATUS;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
  withDeleted?: boolean;
}

export type GetUsersResponseDto = {
  id: number;
  type: USER_TYPES;
  email: string;
  firstName: string;
  lastName: string;
  mainCharacterName: string;
  status: USER_STATUS;
  // [nft-removed] hasNft: boolean;
  createdAt: string;
};

export type UpdateUserStatusDto = {
  status?: USER_STATUS;
};

export type UpdateUserCurrencyDto = {
  currencyType: CURRENCY_TYPES;
  action: string;
  amount: number;
  reason: string;
};

export type SuspendUserDto = {
  restoredAt: string;
  reason: string;
};

export type RestoreUserDto = {
  reason: string;
};

export interface GetUserDeviceLogsDto {
  osType?: OS_TYPES;
  osVersion?: string;
  deviceMemory?: string;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type UserDeviceLogDto = {
  id: number;
  osName: string;
  osVersion: string;
  deviceName: string;
  deviceMemory: number;
  createdAt: string;
  userId: number;
  userFirstName: string;
  userLastName: string;
  userEmail: string;
};

export interface GetUserStatisticsDto {
  year: number;
  month: number;
}

export type UserStatisticsDto = {
  date: string;
  dailyNewUserCount: number;
  dailyDeletedUserCount: number;
  dailyTotalUserCount: number;
  dailyUniqueUserAccessCount: number;
  dailyAverageActiveDurationSeconds: number;
};

export interface GetDailyAvgPlayTimeTopTenDto {
  date: string;
}

export interface GetDailyAvgPlayTimeTopTenResponseDto {
  user: DaoAuthorDto;
  playtime: number;
}

// [nft-removed] export interface NftSummary {
//   totalCount: number;
//   wallets: { walletAddress: string; count: number; passes: { headerId: number; count: number }[] }[];
//   allPassTypes: { headerId: number; passName: string }[];
// }

// [nft-removed] 유저 상세 응답 타입. nftSummary 필드만 주석 처리하고 나머지는 유지한다.
export interface GetNftUserDetailResponseDto {
  id: number;
  name: string;
  type: USER_TYPES;
  email: string;
  firstName: string;
  lastName: string;
  status: USER_STATUS;
  // [nft-removed] nftSummary: NftSummary;
  soriaAmount: number;
  soriaPlusAmount: number;
  pointAmount: number;
  ap: number;
  dp: number;
  suspendCount: number;
  createdAt: string;
  suspendedReason?: string;
  suspendedAdminLoginId?: string;
  suspendedCreatedAt?: string;
  suspendedRestoredAt?: string;
}

// [nft-removed] export interface GetNftUserQueryDto {
//   page: number;
//   size: number;
// }

// [nft-removed] export interface GetNftUserItemList {
//   id: number;
//   name: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   type: USER_TYPES;
//   status: USER_STATUS;
//   passCount: number;
//   createdAt: string;
// }
