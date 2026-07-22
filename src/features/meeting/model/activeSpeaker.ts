import type { AgoraUid } from '../types'

export type ParticipantVolume = {
  participantUid: AgoraUid
  level: number
}

export const SPEAKING_VOLUME_THRESHOLD = 60

export const getSpeakerUidKeys = (
  participantVolumes: ParticipantVolume[],
): string[] => {
  return [
    ...new Set(
      participantVolumes
        .filter((participantVolume) => participantVolume.level > SPEAKING_VOLUME_THRESHOLD)
        .map((participantVolume) => String(participantVolume.participantUid)),
    ),
  ].sort()
}

export const areParticipantKeysEqual = (
  currentParticipantKeys: string[],
  nextParticipantKeys: string[],
) => {
  return (
    currentParticipantKeys.length === nextParticipantKeys.length &&
    currentParticipantKeys.every((participantKey, index) => participantKey === nextParticipantKeys[index])
  )
}
