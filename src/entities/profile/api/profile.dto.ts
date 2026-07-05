import { type ADMIN_ROLE_TYPE_CODES } from "~/entities/admin-settings/model/admin.enum";

export type GetProfileResponseDto = {
  id: number;
  accountId: string;
  loginId: string;
  name: string;
  email: string;
  contact?: string;
  loginAttemptCount: number;
  isLocked: boolean;
  isActive: boolean;
};

export type GetRbacResponseDto = {
  roles: ADMIN_ROLE_TYPE_CODES[];
  permissions: string[];
};

export type UpdateProfileDto = {
  name?: string;
  email?: string;
  contact?: string;
  isActive?: boolean;
  isLocked?: boolean;
};

export type UpdatePasswordDto = {
  password: string;
};
