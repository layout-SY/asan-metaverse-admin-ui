/** 25) DAO 정책 조회 - 응답 */
export interface GetDaoPolicyResponseDto {
  version: number;
  isActive: boolean;
  proposalFee: number;
  approveReward: number;
  updatedAt: string;
}

/** 26) DAO 정책 수정 - 요청 */
export interface PatchDaoPolicyRequestDto {
  version?: number;
  isActive?: boolean;
  proposalFee?: number;
  approveReward?: number;
}

/** 26) DAO 정책 수정 - 응답 */
export interface PatchDaoPolicyResponseDto {
  version: number;
  updatedAt: string;
}

/** 27) 투표 정산 재실행 - 응답 */
export interface RestartDaoJobsSettleResponseDto {
  proposalId: number;
  settleResult: string;
  executedAt: string;
}
