import type { ChangeEvent, FormEvent } from 'react'
import { FileJson } from 'lucide-react'

type JsonCredentialSectionProps = {
  value: string
  isSubmitting: boolean
  onChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export const JsonCredentialSection = ({ value, isSubmitting, onChange, onSubmit }: JsonCredentialSectionProps) => {
  const handleJsonValueChange = (event: ChangeEvent<HTMLTextAreaElement>) =>
    onChange(event.target.value)
  return (
    <form className="rail-section" onSubmit={onSubmit}>
      <div className="section-title"><FileJson size={18} aria-hidden="true" /><h2>개발용 JSON 입장</h2></div>
      <label className="field">
        <span>API 응답 JSON</span>
        <textarea className="json-input" value={value} onChange={handleJsonValueChange} rows={7} placeholder='{"meeting": {...}, "rtcCredential": {...}}' />
      </label>
      <button className="secondary-action" type="submit" disabled={isSubmitting}>
        <FileJson size={18} aria-hidden="true" />JSON으로 입장
      </button>
    </form>
  )
}
