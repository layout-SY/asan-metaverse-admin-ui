/** 10) 메인 게시판 수동 등록 - 응답 */
export interface CreateMainBoardPublishDaoResponseDto {
  proposalId: number;
  listedOnMain: boolean;
  listedAt: string;
}

/** 11) 메인 게시판 노출 해제 - 응답 */
export interface DeleteDaoMainBoardPublishResponseDto {
  proposalId: number;
  listedOnMain: false;
}
