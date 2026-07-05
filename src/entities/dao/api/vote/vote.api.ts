import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import {
  type CreateCloseDaoVoteRequestDto,
  type CreateCloseDaoVoteResponseDto,
  type CreateDaoVoteRequestDto,
  type CreateDaoVoteResponseDto,
  type CreateForceEndDaoVoteRequestDto,
  type GetDaoVoteResultResponseDto,
  type GetDaoVotesQueryDto,
  type GetDaoVotesResponseDto,
} from "./vote.dto";

const RESOURCE = "/v1/dao";

export const createDaoVoteApi = (instance: AxiosInstance) => ({
  createDaoProposalVote: async (proposalId: number, payload: CreateDaoVoteRequestDto) => {
    const resData: AxiosResponse<CreateDaoVoteResponseDto> = await instance.post(`${RESOURCE}/proposals/${proposalId}/votes`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },

  getDaoVotes: async (params: GetDaoVotesQueryDto) => {
    const resData: AxiosResponse<GetDaoVotesResponseDto> = await instance.get(`${RESOURCE}/votes`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getDaoVotesResult: async (proposalId: number) => {
    const resData: AxiosResponse<GetDaoVoteResultResponseDto> = await instance.get(`${RESOURCE}/votes/${proposalId}/result`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  closeDaoVote: async (proposalId: number, payload?: CreateCloseDaoVoteRequestDto) => {
    const resData: AxiosResponse<CreateCloseDaoVoteResponseDto> = await instance.post(`${RESOURCE}/votes/${proposalId}/close`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },

  forceEndDaoVote: async (proposalId: number, payload?: CreateForceEndDaoVoteRequestDto) => {
    const resData: AxiosResponse<void> = await instance.post(`${RESOURCE}/votes/${proposalId}/force-close`, payload, { ...customConfig });

    const { data } = resData;
    return data;
  },
});
