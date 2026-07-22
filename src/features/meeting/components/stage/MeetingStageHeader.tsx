import { Radio, Users } from 'lucide-react'
import type { AgoraUid, MeetingWithRtcCredential, RtcStatus } from '../../types'

type MeetingStageHeaderProps = {
  meetingAccess: MeetingWithRtcCredential | null
  status: RtcStatus
  localUid: AgoraUid | null
  remoteParticipantCount: number
}

/** 변경이 잦은 미디어 그리드와 분리하여 회의 식별 정보를 표시한다. */
export const MeetingStageHeader = ({
  meetingAccess,
  status,
  localUid,
  remoteParticipantCount,
}: MeetingStageHeaderProps) => {
  return (
    <>
      <header className="stage-header">
        <div>
          <p className="eyebrow">Agora Video Meeting</p>
          <h1>{meetingAccess?.meeting.title ?? '회의 준비'}</h1>
          <p className="stage-description">
            {meetingAccess?.meeting.description ??
              '회의를 생성하거나 초대 코드로 참가해 주세요.'}
          </p>
        </div>
        <div className={`connection-badge connection-badge--${status}`}>
          <Radio size={16} aria-hidden="true" />
          {rtcStatusLabelMap[status]}
        </div>
      </header>
      <div className="stage-meta" aria-label="회의 접속 정보">
        <span>
          <Users size={16} aria-hidden="true" />
          원격 {remoteParticipantCount}명
        </span>
        <span>채널 {meetingAccess?.rtcCredential.channelName ?? '-'}</span>
        <span>내 UID {localUid ?? meetingAccess?.rtcCredential.localUid ?? '-'}</span>
      </div>
    </>
  )
}

const rtcStatusLabelMap: Record<RtcStatus, string> = {
  idle: '대기 중',
  joining: '입장 중',
  joined: '연결됨',
  leaving: '나가는 중',
  error: '오류',
}
