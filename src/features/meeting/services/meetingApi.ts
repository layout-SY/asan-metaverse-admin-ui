import type { CreateMeetingRequest, JoinMeetingRequest, Meeting, MeetingWithRtcCredential, RefreshRtcTokenRequest, RtcCredential } from "../types";
import { parseApiErrorResponse, parseMeetingApiResponse, parseRtcApiResponse } from "./meetingApiParser";

export { parseApiErrorResponse, parseMeetingApiResponse, parseRtcApiResponse } from "./meetingApiParser";

type MeetingFallbackFactory = (credential: RtcCredential) => Meeting;
type MeetingRequest = CreateMeetingRequest | JoinMeetingRequest | RefreshRtcTokenRequest;

export const createMeeting = (accessToken: string, createMeetingRequest: CreateMeetingRequest) => {
  return requestMeetingApi("/v1/api/admin/agora/meetings", accessToken, createMeetingRequest);
};

export const joinMeetingByInviteCode = (accessToken: string, inviteCode: string, joinMeetingRequest: JoinMeetingRequest) => {
  const encodedInviteCode = encodeURIComponent(inviteCode);
  return requestMeetingApi(`/v1/api/admin/agora/meetings/invite/${encodedInviteCode}/join`, accessToken, joinMeetingRequest, (rtcCredential) => ({
    meetingId: `invite:${inviteCode}`,
    channelName: rtcCredential.channelName,
    title: "초대 코드 회의",
    inviteCode,
    status: "ready",
    expiresAt: rtcCredential.tokenExpiresAt,
  }));
};

export const joinMeetingByRtcToken = (accessToken: string, meeting: Meeting, refreshRtcTokenRequest: RefreshRtcTokenRequest) => {
  return requestMeetingApi(
    `/v1/api/admin/agora/meetings/${encodeURIComponent(meeting.meetingId)}/join`,
    accessToken,
    refreshRtcTokenRequest,
    (rtcCredential) => ({
      ...meeting,
      channelName: rtcCredential.channelName,
    }),
  );
};

/* <입력 폼 패널 개발용 JSON 입장 실행 순서> 3. JSON 구조 평가 */
export const parseMeetingAccessJson = (rawJson: string): MeetingWithRtcCredential => {
  let meetingApiResponse: unknown;

  try {
    meetingApiResponse = JSON.parse(rawJson) as unknown;
  } catch {
    throw new Error("JSON 형식이 올바르지 않습니다.");
  }

  const meetingAccess = parseMeetingApiResponse(meetingApiResponse);
  if (!meetingAccess) {
    throw new Error("회의 JSON 응답 구조가 API 계약과 다릅니다.");
  }
  return meetingAccess;
};

const requestMeetingApi = async (
  path: string,
  accessToken: string,
  meetingRequest: MeetingRequest,
  createFallbackMeeting?: MeetingFallbackFactory,
): Promise<MeetingWithRtcCredential> => {
  const apiBaseUrl = resolveApiBaseUrl();
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL이 설정되어 있지 않습니다.");
  }

  const httpResponse = await fetch(`${apiBaseUrl}${path}`, {
    method: "POST",
    headers: buildMeetingApiHeaders(accessToken),
    body: JSON.stringify(meetingRequest),
  });
  const meetingApiResponse = await parseHttpResponse(httpResponse);

  if (!httpResponse.ok) {
    throw new Error(parseApiErrorResponse(meetingApiResponse));
  }

  const meetingAccess = parseMeetingApiResponse(meetingApiResponse);
  if (meetingAccess) return meetingAccess;

  const rtcCredential = parseRtcApiResponse(meetingApiResponse);
  if (rtcCredential && createFallbackMeeting) {
    return {
      meeting: createFallbackMeeting(rtcCredential),
      rtcCredential,
    };
  }

  throw new Error("회의 API 성공 응답에서 RTC 접속 정보를 찾을 수 없습니다.");
};

const parseHttpResponse = async (httpResponse: Response): Promise<unknown> => {
  const responseText = await httpResponse.text();
  if (!responseText) return null;

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    return null;
  }
};

const resolveApiBaseUrl = () => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
  return baseUrl?.replace(/\/$/, "").replace(/\/docs$/, "") ?? "";
};

const buildMeetingApiHeaders = (accessToken: string): HeadersInit => {
  const trimmedAccessToken = accessToken.trim();
  if (!trimmedAccessToken) {
    return { "Content-Type": "application/json" };
  }

  return {
    Authorization: `Bearer ${trimmedAccessToken}`,
    "Content-Type": "application/json",
  };
};
