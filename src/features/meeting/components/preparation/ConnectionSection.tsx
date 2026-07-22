import type { ChangeEvent } from 'react'
import { KeyRound } from 'lucide-react'

type ConnectionSectionProps = {
  accessToken: string
  userSeq: string
  onAccessTokenChange: (value: string) => void
  onUserSeqChange: (value: string) => void
}

export const ConnectionSection = ({
  accessToken,
  userSeq,
  onAccessTokenChange,
  onUserSeqChange,
}: ConnectionSectionProps) => {
  const handleUserSeqChange = (event: ChangeEvent<HTMLInputElement>) =>
    onUserSeqChange(event.target.value)
  const handleAccessTokenChange = (event: ChangeEvent<HTMLInputElement>) =>
    onAccessTokenChange(event.target.value)
  return (
    <section className="rail-section">
      <div className="section-title">
        <KeyRound size={18} aria-hidden="true" />
        <h2>접속 정보</h2>
      </div>
      <label className="field">
        <span>사용자 Seq</span>
        <input value={userSeq} onChange={handleUserSeqChange} autoComplete="off" placeholder="회의 생성/참가 사용자 Seq" />
      </label>
      <label className="field">
        <span>Access token 선택</span>
        <input type="password" value={accessToken} onChange={handleAccessTokenChange} autoComplete="off" placeholder="인증 연동 시 Bearer 없이 입력" />
      </label>
    </section>
  )
}
