import type { ChangeEvent, FormEvent } from 'react'
import { LogIn } from 'lucide-react'

type JoinMeetingSectionProps = {
  inviteCode: string
  isSubmitting: boolean
  onChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export const JoinMeetingSection = ({ inviteCode, isSubmitting, onChange, onSubmit }: JoinMeetingSectionProps) => {
  const handleInviteCodeChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange(event.target.value.toUpperCase())
  return (
    <form className="rail-section" onSubmit={onSubmit}>
      <div className="section-title"><LogIn size={18} aria-hidden="true" /><h2>초대 코드 참가</h2></div>
      <label className="field">
        <span>초대 코드</span>
        <input value={inviteCode} onChange={handleInviteCodeChange} placeholder="INVITE01" />
      </label>
      <button className="secondary-action" type="submit" disabled={isSubmitting}>
        <LogIn size={18} aria-hidden="true" />코드로 입장
      </button>
    </form>
  )
}
