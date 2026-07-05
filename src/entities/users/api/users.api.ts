import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import {
  type GetUserDeviceLogsDto,
  type GetUserStatisticsDto,
  type GetUserListDto,
  type RestoreUserDto,
  type SuspendUserDto,
  type UpdateUserCurrencyDto,
  type UpdateUserStatusDto,
  type GetDailyAvgPlayTimeTopTenDto,
  type GetDailyAvgPlayTimeTopTenResponseDto,
  type GetNftUserDetailResponseDto,
  // [nft-removed] type GetNftUserItemList,
  // [nft-removed] type GetNftUserQueryDto,
} from "./users.dto";
// [nft-removed] import { type TableApiResponseDto } from "~/shared/api/common/dto";
// [nft-removed] import { type DaoProposalStatus } from "../dao/dao.dto";

const RESOURCE = "/v1/users";

const usersModule = (instance: AxiosInstance) => ({
  getUsers: async (params: GetUserListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getUserByUserId: async (userId: number) => {
    const resData: AxiosResponse<GetNftUserDetailResponseDto> = await instance.get(`${RESOURCE}/${userId}`, customConfig);

    const { data } = resData;
    return data;
  },

  suspendUserByUserId: async (userId: number, payload: SuspendUserDto) => {
    await instance.post(`${RESOURCE}/${userId}/suspended`, payload, customConfig);
  },

  restoreUserByUserId: async (userId: number, payload: RestoreUserDto) => {
    await instance.post(`${RESOURCE}/${userId}/resume`, payload, customConfig);
  },

  // TODO ---- inconsistent endpoint
  // -> request update to POST ${RESOURCE}/${userId}/currency
  updateUserCurrencyByUserId: async (userId: number, payload: UpdateUserCurrencyDto) => {
    await instance.post(`${RESOURCE}/${userId}/currency/update`, payload, customConfig);
  },

  updateUserStatusByUserId: async (userId: number, payload: UpdateUserStatusDto) => {
    await instance.patch(`${RESOURCE}/${userId}/status`, payload, customConfig);
  },

  getuserDeviceLogs: async (params: GetUserDeviceLogsDto) => {
    const resData: any = await instance.get(`${RESOURCE}/device-logs`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getStatistics: async (params: GetUserStatisticsDto) => {
    const resData: any = await instance.get(`${RESOURCE}/statistics`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getDailyAvgPlayTimeTopTen: async (params: GetDailyAvgPlayTimeTopTenDto) => {
    const resData: AxiosResponse<GetDailyAvgPlayTimeTopTenResponseDto[]> = await instance.get(`${RESOURCE}/statistics/${params.date}`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  // [nft-removed] getNftUsers: async (params: GetNftUserQueryDto) => {
  //   const resData: AxiosResponse<TableApiResponseDto<GetNftUserItemList, DaoProposalStatus>> = await instance.get(`${RESOURCE}/nft`, {
  //     params,
  //     ...customConfig,
  //   });
  //
  //   const { data } = resData;
  //   return data;
  // },
});

export default usersModule;
