import { type PaginationDto } from "~/shared/api/common/dto";

export enum EventType {
  ATTENDANCE = "ATTENDANCE",
  ROULETTE = "ROULETTE",
}

export enum EventRouletteConfigType {
  IMAGE = "IMAGE",
  TEXT = "TEXT",
}

export type EventRouletteItemDto = {
  objectId: number;
  objectAmount?: number;
  objectImageUrl?: string;
  chance: number;
  sortOrder?: number;
};

export type CreateEventRouletteDto = {
  id: number;
  code: string;
  startAt: string;
  endAt: string;
  items: EventRouletteItemDto[];
};

export type PatchEventRouletteDto = {
  code?: string;
  startAt?: string;
  endAt?: string;
  isActive?: boolean;
};

export type GetEventRouletteListDto = {
  page: number;
  size: number;
};

export type GetEventRouletteListItemDto = {
  id: number;
  code: string;
  startAt: string;
  endAt: string;
  isActive: boolean;
};

export type GetEventRouletteListResponseDto = {
  content: GetEventRouletteListItemDto[];
  pagination: PaginationDto;
};

export type EventRouletteDto = {
  id: number;
  code: string;
  type: EventType;
  startAt: string;
  endAt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type EventRouletteConfigDto = {
  eventId: number;
  configKey: string;
  configValue: string | null;
  type?: EventRouletteConfigType;
  createdAt: string;
  updatedAt: string | null;
};

export type GetEventRouletteResponseDto = {
  event: EventRouletteDto;
  configs: EventRouletteConfigDto[];
  items: EventRouletteItemDto[];
};

export type PatchEventRouletteConfigItemDto = {
  configKey: string;
  configValue: string;
};

export type PatchEventRouletteConfigDto = {
  configs: PatchEventRouletteConfigItemDto[];
};

export type UpdateEventRouletteItemsDto = {
  items: EventRouletteItemDto[];
};

export interface UploadEventRouletteConfigImageDto {
  //
}
