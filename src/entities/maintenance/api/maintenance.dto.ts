export type SynthoriaConfigDto = {
  id?: number;
  configKey: string;
  configValue: string | null;
  description?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type GetSynthoriaConfigListResponseDto = SynthoriaConfigDto[];

export type UpdateSynthoriaConfigItemDto = {
  id?: number;
  configKey: string;
  configValue: string;
};

export type UpdateSynthoriaConfigsDto = {
  configs: UpdateSynthoriaConfigItemDto[];
};
