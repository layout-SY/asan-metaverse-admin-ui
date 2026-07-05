import { type ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";

export type CreateAdminDto = {
  loginId: string;
  name: string;
  email: string;
  password: string;
  contact?: string;
  roles: ADMIN_ROLE_TYPE_CODES[];
};

export interface GetAdminListDto {
  roleTypeCode?: ADMIN_ROLE_TYPE_CODES;
  by?: string;
  keyword?: string;
  page: number;
  size: number;
}

export type GetAdminListResponseDto = {
  id: number;
  accountId: string;
  loginId: string;
  name: string;
  email: string;
  isLocked: boolean;
  loginAttemptCount: number;
};

export type GetAdminResponseDto = {
  id: number;
  accountId: string;
  loginId: string;
  name: string;
  email: string;
  contact?: string;
  isLocked: boolean;
  loginAttemptCount: number;
};

export type UpdateAdminDto = {
  name?: string;
  email?: string;
  contact?: string;
  isLocked?: boolean;
};

export type updateAdminPasswordDto = {
  password?: string;
  passwordConfirm?: string;
};

export type GetAdminAuditLogListDto = {
  requestMethod?: string;
  page: number;
  size: number;
};

export type AdminAuditLogDto = {
  id: number;
  adminId: number;
  adminLoginId: string;
  adminName: string;
  createdAt: string;
  ipAddress: string;
  requestEndpoint: string;
  requestMethod: string;
  requestStatus: number;
};

export type GetPoliciesResponseDto = {
  columns: { roleId: number; roleCode: string }[];
  rows: { permissionId: number; permissionCategory: string; permissionCode: string; values: boolean[] }[];
};
