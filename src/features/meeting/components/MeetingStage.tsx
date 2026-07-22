import type { Ref } from "react";
import type { AgoraUid, MeetingWithRtcCredential, RemoteParticipant, RtcStatus } from "../types";
import { MeetingControls } from "./stage/MeetingControls";
import { MeetingStageHeader } from "./stage/MeetingStageHeader";
import { MeetingVideoGrid } from "./stage/MeetingVideoGrid";

type MeetingStageProps = {
  meetingAccess: MeetingWithRtcCredential | null;
  status: RtcStatus;
  localUid: AgoraUid | null;
  micEnabled: boolean;
  cameraEnabled: boolean;
  remoteParticipants: RemoteParticipant[];
  participantSpeakerUidKeys: string[];
  localVideoContainerRef: Ref<HTMLDivElement>;
  bindRemoteVideoContainer: (remoteUid: AgoraUid, element: HTMLDivElement | null) => void;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onLeave: () => void;
};

/** RTC 동작을 직접 소유하지 않고 회의 화면의 각 섹션을 조합한다. */
export const MeetingStage = ({
  meetingAccess,
  status,
  localUid,
  micEnabled,
  cameraEnabled,
  remoteParticipants,
  participantSpeakerUidKeys,
  localVideoContainerRef,
  bindRemoteVideoContainer,
  onToggleMic,
  onToggleCamera,
  onLeave,
}: MeetingStageProps) => (
  <section className="meeting-stage" aria-label="라이브 화상회의">
    <MeetingStageHeader meetingAccess={meetingAccess} status={status} localUid={localUid} remoteParticipantCount={remoteParticipants.length} />
    <MeetingVideoGrid
      localUid={localUid}
      isJoined={status === "joined"}
      micEnabled={micEnabled}
      cameraEnabled={cameraEnabled}
      representativeImageUrl={meetingAccess?.meeting.representativeImageUrl}
      remoteParticipants={remoteParticipants}
      participantSpeakerUidKeys={participantSpeakerUidKeys}
      localVideoContainerRef={localVideoContainerRef}
      bindRemoteVideoContainer={bindRemoteVideoContainer}
    />
    <MeetingControls
      status={status}
      micEnabled={micEnabled}
      cameraEnabled={cameraEnabled}
      onToggleMic={onToggleMic}
      onToggleCamera={onToggleCamera}
      onLeave={onLeave}
    />
  </section>
);
