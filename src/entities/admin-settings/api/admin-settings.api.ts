import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type CreateAdminDto, type GetAdminAuditLogListDto, type GetAdminListDto, type GetPoliciesResponseDto, type UpdateAdminDto, type updateAdminPasswordDto } from "./admin-settings.dto";

const RESOURCE = "/v1/admins";

const adminSettingsModule = (instance: AxiosInstance) => ({
  createAdmin: async (payload: CreateAdminDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },

  getAdmins: async (params: GetAdminListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getAdminByAdminId: async (adminId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${adminId}`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  updateAdminByAdminId: async (adminId: number, payload: UpdateAdminDto) => {
    await instance.patch(`${RESOURCE}/${adminId}`, payload, customConfig);
  },

  getAdminAuditLogList: async (params: GetAdminAuditLogListDto) => {
    const resData: any = await instance.get(`${RESOURCE}/audit`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getPolicies: async (): Promise<GetPoliciesResponseDto> => {
    const resData: any = await instance.get(`${RESOURCE}/policies`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  getAdminRoles: async (): Promise<{ id: number; code: string }[]> => {
    const resData: any = await instance.get(`${RESOURCE}/roles`, { ...customConfig });
    const { data } = resData;
    return data;
  },

  // TODO ---- remove
  updatePasswordByAdminId: async (adminId: number, payload: updateAdminPasswordDto) => {
    await instance.patch(`${RESOURCE}/${adminId}`, payload, customConfig);
  },
});

export default adminSettingsModule;
