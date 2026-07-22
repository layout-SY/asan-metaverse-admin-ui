import type { MeetingWithRtcCredential } from '../../types'

type MeetingAccessSummaryProps = {
  meetingAccess: MeetingWithRtcCredential
}

export const MeetingAccessSummary = ({ meetingAccess }: MeetingAccessSummaryProps) => (
  <section className="rail-section meeting-access-summary">
    <h2>현재 회의 접속 정보</h2>
    <dl>
      <div><dt>회의</dt><dd>{meetingAccess.meeting.title}</dd></div>
      <div><dt>초대 코드</dt><dd>{meetingAccess.meeting.inviteCode}</dd></div>
      <div><dt>만료</dt><dd>{formatMeetingExpiry(meetingAccess.meeting.expiresAt)}</dd></div>
    </dl>
  </section>
)

const formatMeetingExpiry = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}
