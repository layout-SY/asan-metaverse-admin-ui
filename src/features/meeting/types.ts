export type AgoraUid = number | string

export type RtcStatus = 'idle' | 'joining' | 'joined' | 'leaving' | 'error'

export type RefreshRtcCredential = (
  localUid: AgoraUid,
) => Promise<RtcCredential>

export type Meeting = {
  meetingId: string
  publicId?: string
  channelName?: string
  title: string
  description?: string
  inviteCode: string
  status: string
  expiresAt: string
  representativeImageUrl?: string
}

export type RtcCredential = {
  appId: string
  channelName: string
  localUid: AgoraUid
  token: string
  tokenExpiresAt: string
}

export type MeetingWithRtcCredential = {
  meeting: Meeting
  rtcCredential: RtcCredential
}

export type CreateMeetingRequest = {
  title: string
  description?: string
  thumbnailUrl?: string
  mode: 'video'
  hostUserSeq: string
  scheduledEnd: string
}

export type JoinMeetingRequest = {
  userSeq: string
}

export type RefreshRtcTokenRequest = {
  userSeq: string
}

export type MeetingApiResponse<TResponseData> = {
  success: boolean
  code: number
  status: number
  message: string
  data: TResponseData
  timestamp: string
}

export type MeetingResponse = {
  seq: string
  publicId?: string
  channelName: string
  title: string
  description?: string
  thumbnailUrl?: string
  inviteCode: string
  mode?: string
  hostUserSeq?: string
  scheduledStart?: string | null
  scheduledEnd?: string | null
  startedAt?: string | null
  endedAt?: string | null
  maxParticipants?: number | null
  status: string
  createdAt?: string
  updatedAt?: string
}

export type RtcCredentialResponse = {
  appId: string
  channelName?: string
  uid?: AgoraUid
  agoraUid?: AgoraUid
  rtcToken?: string
  token?: string
  expiresAt: string
  role?: string
}

export type MeetingAccessResponse = RtcCredentialResponse & {
  meeting: MeetingResponse
}

export type CreateMeetingResponse = MeetingApiResponse<MeetingAccessResponse>

export type JoinMeetingResponse = MeetingApiResponse<MeetingAccessResponse | RtcCredentialResponse>

export type RefreshRtcTokenResponse = JoinMeetingResponse

export type CreateMeetingFormState = {
  title: string
  description: string
  expiresAt: string
  representativeImageUrl: string
}

export type RemoteParticipant = {
  remoteUid: AgoraUid
  hasAudio: boolean
  hasVideo: boolean
}
