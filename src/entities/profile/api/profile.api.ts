import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type GetProfileResponseDto, type GetRbacResponseDto, type UpdatePasswordDto, type UpdateProfileDto } from "./profile.dto";

const RESOURCE = "/v1/admins/me";

const profileModule = (instance: AxiosInstance) => ({
  getProfile: async (): Promise<GetProfileResponseDto> => {
    const resData: any = await instance.get(`${RESOURCE}`, customConfig);

    const { data } = resData;
    return data;
  },

  getRbac: async (): Promise<GetRbacResponseDto> => {
    const resData: any = await instance.get(`${RESOURCE}/rbac`, customConfig);
    const { data } = resData;
    return data;
  },

  updateProfile: async (payload: UpdateProfileDto): Promise<void> => {
    await instance.patch(`${RESOURCE}`, payload, customConfig);
  },

  updatePassword: async (payload: UpdatePasswordDto): Promise<void> => {
    await instance.patch(`${RESOURCE}/password`, payload, customConfig);
  },
});

export default profileModule;
