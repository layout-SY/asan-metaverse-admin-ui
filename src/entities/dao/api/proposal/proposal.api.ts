import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type TableApiResponseDto } from "~/shared/api/common/dto";
import {
  type CreateDaoProposalRequestDto,
  type CreateDaoProposalResponseDto,
  type GetDaoProposalDetailResponseDto,
  type GetDaoProposalsListItemDto,
  type GetDaoProposalsQueryDto,
  type UpdateDaoProposalQueryDto,
} from "./proposal.dto";
import { type DaoProposalStatus } from "../shared/shared.dto";

const RESOURCE = "/v1/dao";

export const createDaoProposalApi = (instance: AxiosInstance) => ({
  createDaoProposal: async (payload: CreateDaoProposalRequestDto) => {
    const resData: AxiosResponse<CreateDaoProposalResponseDto> = await instance.post(`${RESOURCE}/proposals`, payload, customConfig);
    const { data } = resData;
    return data;
  },

  getDaoProposals: async (params: GetDaoProposalsQueryDto) => {
    const resData: AxiosResponse<TableApiResponseDto<GetDaoProposalsListItemDto, DaoProposalStatus>> = await instance.get(`${RESOURCE}/proposals`, {
      params,
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },

  getDaoProposalsHistory: async (payload: number) => {
    const resData: AxiosResponse<TableApiResponseDto<GetDaoProposalsListItemDto>> = await instance.post(`${RESOURCE}/proposals/history`, payload, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },

  getDaoProposalDetail: async (proposalId: number) => {
    const resData: AxiosResponse<GetDaoProposalDetailResponseDto> = await instance.get(`${RESOURCE}/proposals/${proposalId}`, { ...customConfig });
    const { data } = resData;
    return data;
  },

  updateDaoProposal: async (proposalId: number, payload: UpdateDaoProposalQueryDto) => {
    const resData: AxiosResponse<void> = await instance.patch(`${RESOURCE}/proposals/${proposalId}`, payload, { ...customConfig });
    const { data } = resData;
    return data;
  },

  deleteDaoProposal: async (proposalId: number) => {
    const resData: AxiosResponse<void> = await instance.delete(`${RESOURCE}/proposals/${proposalId}`, { ...customConfig });
    const { data } = resData;
    return data;
  },

  uploadDaoProposalImage: async (payload: FormData) => {
    const resData: AxiosResponse<string> = await instance.post(`${RESOURCE}/proposals/images`, payload, {
      ...customConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const { data } = resData;
    return data;
  },

  deleteDaoProposalImage: async (configUrl: string) => {
    const resData: AxiosResponse<void> = await instance.delete(`${RESOURCE}/proposals/images`, {
      ...customConfig,
      data: { configUrl },
    });

    const { data } = resData;
    return data;
  },
});
