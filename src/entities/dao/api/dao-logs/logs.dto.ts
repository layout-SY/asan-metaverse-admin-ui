import { type PageSizeQueryDto } from "~/shared/api/common/dto";

export interface GetDaoLogsHistoryQueryDto extends PageSizeQueryDto {
  type: "PUT" | "POST" | "PATCH" | "DELETE" | null;
  sort: "LATEST" | "OLDEST" | null;
}

export interface GetDaoLogsHistoryListItemDto {
  id: number;
  worker: {
    id: number;
    name: string;
  };
  method: "PUT" | "POST" | "PATCH" | "DELETE";
  endpoint: string;
  ip: string;
  body: string;
  statusCode: number;
  createdAt: string;
}
