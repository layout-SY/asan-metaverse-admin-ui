import { type AxiosInstance } from "axios";

import { type ChangePasswordDto, type ChangePasswordEmailByLoginIdDto, type SignInDto } from "./auth.dto";

const RESOURCE = "/v1/auth";

const authModule = (instance: AxiosInstance) => ({
  signIn: async (payload: SignInDto) => {
    const resData: any = await instance.post(`${RESOURCE}/sign-in`, payload);

    const { data } = resData;
    return data;
  },
  refreshToken: async (refreshToken: string) => {
    const resData: any = await instance.post(`${RESOURCE}/token/reissue`, undefined, { headers: { Authorization: "Bearer " + refreshToken } });

    const { data } = resData;
    return data;
  },
  changePassword: async (payload: ChangePasswordDto) => {
    await instance.post(`${RESOURCE}/password`, payload);
  },
  requestChangePasswordEmail: async (payload: ChangePasswordEmailByLoginIdDto) => {
    await instance.post(`${RESOURCE}/password/email`, payload);
  },
});

export default authModule;
