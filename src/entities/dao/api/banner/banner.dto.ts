/** 21) 배너 목록 조회 - 응답 항목 */
export interface DaoBannerDto {
  id: number;
  title: string;
  posterUrl: string;
  isActive: boolean;
}

/** 21) 배너 목록 조회 - 응답 */
export interface GetDaoBannersResponseDto {
  content: DaoBannerDto[];
}

/** 22) 배너 등록 - 요청 */
export interface CreateDaoBannerRequestDto {
  title: string;
  posterUrl: string;
  detailText?: string;
  externalUrl?: string;
  startAt?: string;
  endAt?: string;
  sortOrder?: number;
}

/** 22) 배너 등록 - 응답 */
export interface CreateDaoBannerResponseDto {
  id: number;
  title: string;
  createdAt: string;
}

/** 23) 배너 수정 - 요청 */
export interface PatchDaoBannerRequestDto {
  title?: string;
  posterUrl?: string;
  detailText?: string;
  externalUrl?: string;
  startAt?: string;
  endAt?: string;
  sortOrder?: number;
  isActive?: boolean;
}

/** 23) 배너 수정 - 응답 */
export interface PathDaoBannerResponseDto {
  id: number;
  updatedAt: string;
}

/** 24) 배너 삭제 - 응답 */
export interface DeleteDaoBannerResponseDto {
  id: number;
  deleted: boolean;
}
