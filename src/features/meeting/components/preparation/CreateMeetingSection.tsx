import type { ChangeEvent, FormEvent } from 'react'
import { CalendarClock, Image, Plus } from 'lucide-react'
import type { CreateMeetingFormState } from '../../types'

type CreateMeetingSectionProps = {
  form: CreateMeetingFormState
  isSubmitting: boolean
  onChange: (field: keyof CreateMeetingFormState, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export const CreateMeetingSection = ({ form, isSubmitting, onChange, onSubmit }: CreateMeetingSectionProps) => {
  const handleCreateFieldChange = (field: keyof CreateMeetingFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(field, event.target.value)
  return (
    <form className="rail-section" onSubmit={onSubmit}>
      <div className="section-title">
        <Plus size={18} aria-hidden="true" />
        <h2>회의 생성</h2>
      </div>
      <label className="field">
        <span>제목</span>
        <input value={form.title} onChange={handleCreateFieldChange('title')} placeholder="주간 운영 회의" />
      </label>
      <label className="field">
        <span>설명</span>
        <textarea value={form.description} onChange={handleCreateFieldChange('description')} rows={3} placeholder="회의 목적 또는 안내 사항" />
      </label>
      <label className="field">
        <span><CalendarClock size={16} aria-hidden="true" />만료 시간</span>
        <input type="datetime-local" value={form.expiresAt} onChange={handleCreateFieldChange('expiresAt')} />
      </label>
      <label className="field">
        <span><Image size={16} aria-hidden="true" />대표 이미지 URL</span>
        <input value={form.representativeImageUrl} onChange={handleCreateFieldChange('representativeImageUrl')} placeholder="https://..." />
      </label>
      <button className="primary-action" type="submit" disabled={isSubmitting}>
        <Plus size={18} aria-hidden="true" />회의 생성 후 입장
      </button>
    </form>
  )
}
