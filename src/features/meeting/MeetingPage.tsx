import { useState, type FormEvent } from "react";
import { MeetingPreparationPanel } from "./components/MeetingPreparationPanel";
import { MeetingStage } from "./components/MeetingStage";
import { useAgoraMeeting } from "./hooks/useAgoraMeeting";
import { createInitialMeetingForm, validateCreateMeetingForm, validateJoinMeetingForm } from "./model/meetingForms";
import { createMeeting, joinMeetingByInviteCode, joinMeetingByRtcToken, parseMeetingAccessJson } from "./services/meetingApi";
import type { CreateMeetingFormState, MeetingWithRtcCredential } from "./types";

type MeetingAccessSource = "create" | "invite" | "json";

export const MeetingPage = () => {
  const [accessToken, setAccessToken] = useState("");
  const [userSeq, setUserSeq] = useState("");
  const [createForm, setCreateForm] = useState(createInitialMeetingForm);
  const [inviteCode, setInviteCode] = useState("");
  const [credentialJson, setCredentialJson] = useState("");
  const [meetingAccess, setMeetingAccess] = useState<MeetingWithRtcCredential | null>(null);
  const [meetingAccessSource, setMeetingAccessSource] = useState<MeetingAccessSource>("create");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrorMessage, setFormErrorMessage] = useState("");

  const agoraMeeting = useAgoraMeeting();
  const isPreparationLocked = agoraMeeting.status === "joining" || agoraMeeting.status === "joined" || agoraMeeting.status === "leaving";

  const handleCreateFormChange = (field: keyof CreateMeetingFormState, value: string) => {
    setCreateForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  };

  /* 접근 정보의 출처에 맞는 토큰 갱신 방법을 준비한 뒤 Agora 채널에 입장한다. */
  const joinMeetingChannel = async (meetingAccess: MeetingWithRtcCredential, accessSource: MeetingAccessSource, meetingUserSeq: string) => {
    setMeetingAccess(meetingAccess);
    setMeetingAccessSource(accessSource);
    await agoraMeeting.joinRtcChannel(meetingAccess.rtcCredential, async () => {
      if (accessSource === "json") {
        return meetingAccess.rtcCredential;
      }

      const refreshedMeetingAccess =
        accessSource === "invite"
          ? await joinMeetingByInviteCode(accessToken, meetingAccess.meeting.inviteCode, { userSeq: meetingUserSeq })
          : await joinMeetingByRtcToken(accessToken, meetingAccess.meeting, { userSeq: meetingUserSeq });

      setMeetingAccess(refreshedMeetingAccess);
      return refreshedMeetingAccess.rtcCredential;
    });
  };

  const handleCreateSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPreparationLocked) {
      setFormErrorMessage("회의 중에는 새 입장 요청을 보낼 수 없습니다.");
      return;
    }

    const validation = validateCreateMeetingForm(createForm, userSeq);

    if (!validation.ok) {
      setFormErrorMessage(validation.message);
      return;
    }

    setIsSubmitting(true);
    setFormErrorMessage("");

    void createMeeting(accessToken, validation.request)
      .then((createdMeetingAccess) => joinMeetingChannel(createdMeetingAccess, "create", validation.request.hostUserSeq))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "회의 생성 중 알 수 없는 오류가 발생했습니다.";
        setFormErrorMessage(message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleJoinSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPreparationLocked) {
      setFormErrorMessage("회의 중에는 새 입장 요청을 보낼 수 없습니다.");
      return;
    }

    const validation = validateJoinMeetingForm(inviteCode, userSeq);

    if (!validation.ok) {
      setFormErrorMessage(validation.message);
      return;
    }

    const normalizedInviteCode = inviteCode.trim().toUpperCase();
    setInviteCode(normalizedInviteCode);
    setIsSubmitting(true);
    setFormErrorMessage("");

    void joinMeetingByInviteCode(accessToken, normalizedInviteCode, validation.request)
      .then((joinedMeetingAccess) => joinMeetingChannel(joinedMeetingAccess, "invite", validation.request.userSeq))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "초대 코드 참가 중 알 수 없는 오류가 발생했습니다.";
        setFormErrorMessage(message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  /* <입력 폼 패널 개발용 JSON 입장 실행 순서> 2. 회의 상태에 따른 회의실 입장 가능 처리 */
  const submitCredentialJson = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPreparationLocked) {
      setFormErrorMessage("회의 중에는 새 입장 요청을 보낼 수 없습니다.");
      return;
    }

    setIsSubmitting(true);
    setFormErrorMessage("");

    try {
      const parsedMeetingAccess = parseMeetingAccessJson(credentialJson);
      void joinMeetingChannel(parsedMeetingAccess, "json", "").finally(() => {
        setIsSubmitting(false);
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "JSON 처리 중 알 수 없는 오류가 발생했습니다.";
      setFormErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  const handleLeaveMeeting = () => {
    void agoraMeeting.leaveRtcSession();
  };

  const handleToggleMicrophone = () => {
    void agoraMeeting.toggleRtcMicrophone();
  };

  const handleToggleCamera = () => {
    void agoraMeeting.toggleRtcCamera();
  };

  const visibleErrorMessage = formErrorMessage || agoraMeeting.errorMessage || "";

  return (
    <main className="meeting-app">
      {/* 입력 폼 패널 */}
      <MeetingPreparationPanel
        accessToken={accessToken}
        userSeq={userSeq}
        createForm={createForm}
        inviteCode={inviteCode}
        credentialJson={credentialJson}
        isSubmitting={isSubmitting || isPreparationLocked}
        meetingAccess={meetingAccess}
        onAccessTokenChange={setAccessToken}
        onUserSeqChange={setUserSeq}
        onCreateFormChange={handleCreateFormChange}
        onInviteCodeChange={setInviteCode}
        onCredentialJsonChange={setCredentialJson}
        onCreateSubmit={handleCreateSubmit}
        onJoinSubmit={handleJoinSubmit}
        onCredentialJsonSubmit={submitCredentialJson}
      />

      <div className="stage-column">
        <div className="error-region" role="alert" aria-live="assertive">
          {visibleErrorMessage ? visibleErrorMessage : " "}
        </div>
        <MeetingStage
          meetingAccess={meetingAccess}
          status={agoraMeeting.status}
          localUid={agoraMeeting.localUid}
          micEnabled={agoraMeeting.micEnabled}
          cameraEnabled={agoraMeeting.cameraEnabled}
          remoteParticipants={agoraMeeting.remoteParticipants}
          participantSpeakerUidKeys={agoraMeeting.participantSpeakerUidKeys}
          localVideoContainerRef={agoraMeeting.localVideoContainerRef}
          bindRemoteVideoContainer={agoraMeeting.bindRemoteVideoContainer}
          onToggleMic={handleToggleMicrophone}
          onToggleCamera={handleToggleCamera}
          onLeave={handleLeaveMeeting}
        />
        <p className="meeting-access-source">현재 진입 경로: {meetingAccessSource === "json" ? "개발용 JSON" : "API"}</p>
      </div>
    </main>
  );
};
