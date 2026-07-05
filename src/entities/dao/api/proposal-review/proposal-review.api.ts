import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type TableApiResponseDto } from "~/shared/api/common/dto";
import { type DaoProposalReviewStatus } from "../shared/shared.dto";
import {
  type CreateDaoProposalReviewQueryDto,
  type CreateDaoProposalReviewResponseDto,
  type GetDaoProposalReviewDetailResponseDto,
  type GetDaoProposalsReviewListItemDto,
  type GetDaoProposalsReviewQueryDto,
} from "./proposal-review.dto";

const RESOURCE = "/v1/dao";

export const createDaoProposalReviewApi = (instance: AxiosInstance) => ({
  getDaoProposalsReview: async (params: GetDaoProposalsReviewQueryDto) => {
    const resData: AxiosResponse<TableApiResponseDto<GetDaoProposalsReviewListItemDto, DaoProposalReviewStatus>> = await instance.get(
      `${RESOURCE}/proposals/reviews`,
      {
        params,
        ...customConfig,
      },
    );

    const { data } = resData;
    return data;
  },

  getDaoProposalReviewDetail: async (proposalId: number) => {
    const resData: AxiosResponse<GetDaoProposalReviewDetailResponseDto> = await instance.get(`${RESOURCE}/proposals/${proposalId}/review/detail`, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },

  createDaoProposalReview: async (proposalId: number, payload: CreateDaoProposalReviewQueryDto) => {
    const resData: AxiosResponse<CreateDaoProposalReviewResponseDto> = await instance.post(`${RESOURCE}/proposals/${proposalId}/review`, payload, {
      ...customConfig,
    });

    const { data } = resData;
    return data;
  },
});
