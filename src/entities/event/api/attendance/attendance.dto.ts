import { type PaginationDto } from "~/shared/api/common/dto";

export enum EventType {
  ATTENDANCE = "ATTENDANCE",
  ROULETTE = "ROULETTE",
}

export enum EventAttendanceItemType {
  DAILY = "DAILY",
  ACC = "ACC",
}

export enum EventAttendanceConfigType {
  IMAGE = "IMAGE",
  TEXT = "TEXT",
}

export type EventAttendanceItemDto = {
  day: number;
  type: EventAttendanceItemType;
  objectId: number;
  objectAmount?: number;
  sortOrder?: number;
};

export type CreateEventAttendanceDto = {
  id: number;
  code: string;
  startAt: string;
  endAt: string;
  items: EventAttendanceItemDto[];
};

export type PatchEventAttendanceDto = {
  code?: string;
  startAt?: string;
  endAt?: string;
  isActive?: boolean;
};

export type GetEventAttendanceListDto = {
  page: number;
  size: number;
};

export type GetEventAttendanceListItemDto = {
  id: number;
  code: string;
  startAt: string;
  endAt: string;
  isActive: boolean;
};

export type GetEventAttendanceListResponseDto = {
  content: GetEventAttendanceListItemDto[];
  pagination: PaginationDto;
};

export type EventAttendanceDto = {
  id: number;
  code: string;
  type: EventType;
  startAt: string;
  endAt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type EventAttendanceConfigDto = {
  eventId: number;
  configKey: string;
  configValue: string | null;
  type?: EventAttendanceConfigType;
  createdAt: string;
  updatedAt: string | null;
};

export type GetEventAttendanceResponseDto = {
  event: EventAttendanceDto;
  configs: EventAttendanceConfigDto[];
  items: EventAttendanceItemDto[];
};

export type PatchEventAttendanceConfigItemDto = {
  configKey: string;
  configValue: string;
};

export type PatchEventAttendanceConfigDto = {
  configs: PatchEventAttendanceConfigItemDto[];
};

export type UpdateEventAttendanceItemsDto = {
  items: EventAttendanceItemDto[];
};

export interface UploadEventAttendanceConfigImageDto {
  //
}
