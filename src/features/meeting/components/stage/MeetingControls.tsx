import { Camera, CameraOff, Mic, MicOff, PhoneOff } from 'lucide-react'
import type { RtcStatus } from '../../types'

type MeetingControlsProps = {
  status: RtcStatus
  micEnabled: boolean
  cameraEnabled: boolean
  onToggleMic: () => void
  onToggleCamera: () => void
  onLeave: () => void
}

export const MeetingControls = ({
  status,
  micEnabled,
  cameraEnabled,
  onToggleMic,
  onToggleCamera,
  onLeave,
}: MeetingControlsProps) => {
  const isJoined = status === 'joined'
  return (
    <div className="meeting-controls" aria-label="회의 컨트롤">
      <button type="button" className="control-button" onClick={onToggleMic} disabled={!isJoined} aria-pressed={micEnabled}>
        {micEnabled ? <Mic size={19} aria-hidden="true" /> : <MicOff size={19} aria-hidden="true" />}
        {micEnabled ? '마이크 켜짐' : '마이크 꺼짐'}
      </button>
      <button type="button" className="control-button" onClick={onToggleCamera} disabled={!isJoined} aria-pressed={cameraEnabled}>
        {cameraEnabled ? <Camera size={19} aria-hidden="true" /> : <CameraOff size={19} aria-hidden="true" />}
        {cameraEnabled ? '카메라 켜짐' : '카메라 꺼짐'}
      </button>
      <button
        type="button"
        className="control-button control-button--danger"
        onClick={onLeave}
        disabled={status === 'idle' || status === 'joining' || status === 'leaving'}
      >
        <PhoneOff size={19} aria-hidden="true" />
        나가기
      </button>
    </div>
  )
}
