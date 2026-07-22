import { memo, useMemo, type Ref } from 'react'
import { CameraOff, Mic, MicOff } from 'lucide-react'
import type { AgoraUid, RemoteParticipant } from '../../types'

type VideoTileProps = {
  title: string
  subtitle: string
  isAudioEnabled: boolean
  isVideoEnabled: boolean
  isSpeaking: boolean
  videoRef?: Ref<HTMLDivElement>
  imageUrl?: string
}

type MeetingVideoGridProps = {
  localUid: AgoraUid | null
  isJoined: boolean
  micEnabled: boolean
  cameraEnabled: boolean
  representativeImageUrl?: string
  remoteParticipants: RemoteParticipant[]
  participantSpeakerUidKeys: string[]
  localVideoContainerRef: Ref<HTMLDivElement>
  bindRemoteVideoContainer: (remoteUid: AgoraUid, element: HTMLDivElement | null) => void
}

/** 미디어 화면을 렌더링하고 빈번한 발언자 상태 갱신 범위를 격리한다. */
export const MeetingVideoGrid = ({
  localUid,
  isJoined,
  micEnabled,
  cameraEnabled,
  representativeImageUrl,
  remoteParticipants,
  participantSpeakerUidKeys,
  localVideoContainerRef,
  bindRemoteVideoContainer,
}: MeetingVideoGridProps) => {
  const participantSpeakerKeySet = useMemo(() => new Set(participantSpeakerUidKeys), [participantSpeakerUidKeys])
  return (
    <>
      <div className="video-grid">
        <VideoTile
          title="나"
          subtitle={localUid !== null ? `UID ${localUid}` : '입장 전'}
          isAudioEnabled={micEnabled && isJoined}
          isVideoEnabled={cameraEnabled && isJoined}
          isSpeaking={localUid !== null && participantSpeakerKeySet.has(String(localUid))}
          videoRef={localVideoContainerRef}
          imageUrl={representativeImageUrl}
        />
        {remoteParticipants.map((participant) => (
          <RemoteVideoTile
            key={participant.remoteUid.toString()}
            participant={participant}
            isSpeaking={participantSpeakerKeySet.has(String(participant.remoteUid))}
            bindRemoteVideoContainer={bindRemoteVideoContainer}
          />
        ))}
      </div>
      {remoteParticipants.length === 0 ? <p className="empty-remote">원격 참가자가 입장하면 영상이 표시됩니다.</p> : null}
    </>
  )
}

const VideoTile = memo(({
  title,
  subtitle,
  isAudioEnabled,
  isVideoEnabled,
  isSpeaking,
  videoRef,
  imageUrl,
}: VideoTileProps) => (
  <article className={`video-tile${isSpeaking ? ' video-tile--speaking' : ''}`}>
    {imageUrl && !isVideoEnabled ? <img className="video-tile__image" src={imageUrl} alt="" /> : null}
    <div className="video-tile__surface" ref={videoRef} aria-label={`${title} 영상`} />
    {!isVideoEnabled ? <div className="video-tile__empty"><CameraOff size={30} aria-hidden="true" /><span>카메라 꺼짐</span></div> : null}
    <div className="video-tile__meta">
      <div><strong>{title}</strong><span>{subtitle}</span></div>
      <span className="media-state" aria-label="오디오 상태">
        {isAudioEnabled ? <Mic size={16} aria-hidden="true" /> : <MicOff size={16} aria-hidden="true" />}
      </span>
    </div>
  </article>
))
VideoTile.displayName = 'VideoTile'

const RemoteVideoTile = memo(({
  participant,
  isSpeaking,
  bindRemoteVideoContainer,
}: {
  participant: RemoteParticipant
  isSpeaking: boolean
  bindRemoteVideoContainer: MeetingVideoGridProps['bindRemoteVideoContainer']
}) => (
  <VideoTile
    title={`참가자 ${participant.remoteUid}`}
    subtitle={participant.hasVideo ? '영상 수신 중' : '대기 중'}
    isAudioEnabled={participant.hasAudio}
    isVideoEnabled={participant.hasVideo}
    isSpeaking={isSpeaking}
    videoRef={(element) => bindRemoteVideoContainer(participant.remoteUid, element)}
  />
))
RemoteVideoTile.displayName = 'RemoteVideoTile'
