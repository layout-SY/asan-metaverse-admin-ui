import { type OptionalPageSizeQueryDto, type PaginationDto } from "~/shared/api/common/dto";
import { type DaoVoiceRoomStatus } from "../shared/shared.dto";

/** 19) 보이스룸 목록 조회 - 쿼리 */
export interface GetDaoVoiceRoomsQueryDto extends OptionalPageSizeQueryDto {
  proposalId?: number;
  status?: DaoVoiceRoomStatus;
}

/** 19) 보이스룸 목록 조회 - 응답 항목 */
export interface GetDaoVoiceRoomsListItemDto {
  roomId: number;
  proposalId: number;
  currentCapacity: number;
  maxCapacity: number;
  status: DaoVoiceRoomStatus;
}

/** 19) 보이스룸 목록 조회 - 응답 */
export interface GetDaoVoiceRoomsResponseDto {
  content: GetDaoVoiceRoomsListItemDto[];
  pagination: PaginationDto;
}

/** 20) 보이스룸 강제 종료 - 응답 */
export interface CloseDaoVoiceRoomResponseDto {
  roomId: number;
  status: DaoVoiceRoomStatus;
  closedAt: string;
}
