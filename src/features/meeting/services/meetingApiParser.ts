import type { AgoraUid, Meeting, MeetingAccessResponse, MeetingResponse, MeetingWithRtcCredential, RtcCredential, RtcCredentialResponse } from "../types";

export const parseRtcApiResponse = (meetingApiResponse: unknown): RtcCredential | null => {
  const responseData = unwrapResponseData(meetingApiResponse);
  const rtcCredentialResponse = readRtcCredentialResponse(responseData);
  return rtcCredentialResponse ? mapRtcCredentialResponse(rtcCredentialResponse) : null;
};

/* <입력 폼 패널 개발용 JSON 입장 실행 순서> 4. API 응답 또는 내부 회의 접근 정보 파싱 */
export const parseMeetingApiResponse = (meetingApiResponse: unknown): MeetingWithRtcCredential | null => {
  const responseData = unwrapResponseData(meetingApiResponse);
  const meetingAccessResponse = readMeetingAccessResponse(responseData);
  if (meetingAccessResponse) return mapMeetingAccessResponse(meetingAccessResponse);

  return parseStoredMeetingAccess(responseData);
};

export const parseApiErrorResponse = (meetingApiResponse: unknown): string => {
  if (!isUnknownRecord(meetingApiResponse)) return "알 수 없는 오류가 발생했습 니다.";
  const message = readOptionalString(meetingApiResponse, "message");
  const error = readOptionalString(meetingApiResponse, "error");
  return message ?? error ?? "알 수 없는 오류가 발생했습니다.";
};

const readMeetingAccessResponse = (responseData: unknown): MeetingAccessResponse | null => {
  if (!isUnknownRecord(responseData)) return null;
  const meetingResponse = readMeetingResponse(responseData.meeting);
  if (!meetingResponse) return null;

  const rtcCredentialResponse = readRtcCredentialResponse(responseData, meetingResponse.channelName);
  if (!rtcCredentialResponse) return null;

  return {
    ...rtcCredentialResponse,
    meeting: meetingResponse,
  };
};

const readMeetingResponse = (meetingResponse: unknown): MeetingResponse | null => {
  if (!isUnknownRecord(meetingResponse)) return null;
  const seq = readRequiredString(meetingResponse, "seq");
  const channelName = readRequiredString(meetingResponse, "channelName");
  const title = readRequiredString(meetingResponse, "title");
  const inviteCode = readRequiredString(meetingResponse, "inviteCode");
  const status = readRequiredString(meetingResponse, "status");
  if (!seq || !channelName || !title || !inviteCode || !status) return null;

  return {
    seq,
    channelName,
    title,
    inviteCode,
    status,
    publicId: readOptionalString(meetingResponse, "publicId"),
    description: readOptionalString(meetingResponse, "description"),
    thumbnailUrl: readOptionalString(meetingResponse, "thumbnailUrl"),
    mode: readOptionalString(meetingResponse, "mode"),
    hostUserSeq: readOptionalString(meetingResponse, "hostUserSeq"),
    scheduledStart: readNullableString(meetingResponse, "scheduledStart"),
    scheduledEnd: readNullableString(meetingResponse, "scheduledEnd"),
    startedAt: readNullableString(meetingResponse, "startedAt"),
    endedAt: readNullableString(meetingResponse, "endedAt"),
    maxParticipants: readNullableNumber(meetingResponse, "maxParticipants"),
    createdAt: readOptionalString(meetingResponse, "createdAt"),
    updatedAt: readOptionalString(meetingResponse, "updatedAt"),
  };
};

const readRtcCredentialResponse = (rtcCredentialResponse: unknown, fallbackChannelName?: string): RtcCredentialResponse | null => {
  if (!isUnknownRecord(rtcCredentialResponse)) return null;
  const appId = readRequiredString(rtcCredentialResponse, "appId");
  const channelName = readRequiredString(rtcCredentialResponse, "channelName") ?? fallbackChannelName;
  const localUidResponse = readAgoraUid(rtcCredentialResponse, "uid") ?? readAgoraUid(rtcCredentialResponse, "agoraUid");
  const tokenResponse = readRequiredString(rtcCredentialResponse, "rtcToken") ?? readRequiredString(rtcCredentialResponse, "token");
  const expiresAt = readRequiredString(rtcCredentialResponse, "expiresAt");
  if (!appId || !channelName || localUidResponse === null || !tokenResponse || !expiresAt) return null;

  return {
    appId,
    channelName,
    uid: localUidResponse,
    rtcToken: tokenResponse,
    expiresAt,
    role: readOptionalString(rtcCredentialResponse, "role"),
  };
};

const mapMeetingAccessResponse = (meetingAccessResponse: MeetingAccessResponse): MeetingWithRtcCredential => {
  const rtcCredential = mapRtcCredentialResponse(meetingAccessResponse);
  const meetingResponse = meetingAccessResponse.meeting;

  return {
    meeting: {
      meetingId: meetingResponse.seq,
      publicId: meetingResponse.publicId,
      channelName: meetingResponse.channelName,
      title: meetingResponse.title,
      inviteCode: meetingResponse.inviteCode,
      status: meetingResponse.status,
      expiresAt: meetingResponse.scheduledEnd ?? rtcCredential.tokenExpiresAt,
      description: meetingResponse.description,
      representativeImageUrl: meetingResponse.thumbnailUrl,
    },
    rtcCredential,
  };
};

const mapRtcCredentialResponse = (rtcCredentialResponse: RtcCredentialResponse): RtcCredential => {
  const localUid = rtcCredentialResponse.uid ?? rtcCredentialResponse.agoraUid;
  const token = rtcCredentialResponse.rtcToken ?? rtcCredentialResponse.token;

  if (!rtcCredentialResponse.channelName || localUid === undefined || !token) {
    throw new Error("RTC 인증 응답을 내부 데이터로 변환할 수 없습니다.");
  }

  return {
    appId: rtcCredentialResponse.appId,
    channelName: rtcCredentialResponse.channelName,
    localUid,
    token,
    tokenExpiresAt: rtcCredentialResponse.expiresAt,
  };
};

const parseStoredMeetingAccess = (meetingAccess: unknown): MeetingWithRtcCredential | null => {
  if (!isUnknownRecord(meetingAccess)) return null;
  const meeting = parseStoredMeeting(meetingAccess.meeting);
  const rtcCredential = parseStoredRtcCredential(meetingAccess.rtcCredential);
  return meeting && rtcCredential ? { meeting, rtcCredential } : null;
};

const parseStoredMeeting = (meeting: unknown): Meeting | null => {
  if (!isUnknownRecord(meeting)) return null;
  const meetingId = readRequiredString(meeting, "meetingId");
  const title = readRequiredString(meeting, "title");
  const inviteCode = readRequiredString(meeting, "inviteCode");
  const status = readRequiredString(meeting, "status");
  const expiresAt = readRequiredString(meeting, "expiresAt");
  if (!meetingId || !title || !inviteCode || !status || !expiresAt) return null;

  return {
    meetingId,
    title,
    inviteCode,
    status,
    expiresAt,
    publicId: readOptionalString(meeting, "publicId"),
    channelName: readOptionalString(meeting, "channelName"),
    description: readOptionalString(meeting, "description"),
    representativeImageUrl: readOptionalString(meeting, "representativeImageUrl"),
  };
};

const parseStoredRtcCredential = (rtcCredential: unknown): RtcCredential | null => {
  if (!isUnknownRecord(rtcCredential)) return null;
  const appId = readRequiredString(rtcCredential, "appId");
  const channelName = readRequiredString(rtcCredential, "channelName");
  const localUid = readAgoraUid(rtcCredential, "localUid") ?? readAgoraUid(rtcCredential, "uid");
  const token = readRequiredString(rtcCredential, "token");
  const tokenExpiresAt = readRequiredString(rtcCredential, "tokenExpiresAt");
  if (!appId || !channelName || localUid === null || !token || !tokenExpiresAt) return null;

  return { appId, channelName, localUid, token, tokenExpiresAt };
};

const unwrapResponseData = (meetingApiResponse: unknown): unknown => {
  if (isUnknownRecord(meetingApiResponse) && "data" in meetingApiResponse) {
    return meetingApiResponse.data;
  }
  return meetingApiResponse;
};

const isUnknownRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const readRequiredString = (source: Record<string, unknown>, key: string): string | null => {
  const value = source[key];
  return typeof value === "string" ? value : null;
};

const readOptionalString = (source: Record<string, unknown>, key: string): string | undefined => {
  const value = source[key];
  return typeof value === "string" ? value : undefined;
};

const readNullableString = (source: Record<string, unknown>, key: string): string | null => {
  const value = source[key];
  return typeof value === "string" ? value : null;
};

const readNullableNumber = (source: Record<string, unknown>, key: string): number | null => {
  const value = source[key];
  return typeof value === "number" ? value : null;
};

const readAgoraUid = (source: Record<string, unknown>, key: string): AgoraUid | null => {
  const value = source[key];
  return typeof value === "string" || typeof value === "number" ? value : null;
};
