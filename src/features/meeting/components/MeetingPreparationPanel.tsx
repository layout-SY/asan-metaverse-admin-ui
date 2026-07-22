import type { FormEvent } from "react";
import type { CreateMeetingFormState, MeetingWithRtcCredential } from "../types";
import { ConnectionSection } from "./preparation/ConnectionSection";
import { CreateMeetingSection } from "./preparation/CreateMeetingSection";
import { JoinMeetingSection } from "./preparation/JoinMeetingSection";
import { JsonCredentialSection } from "./preparation/JsonCredentialSection";
import { MeetingAccessSummary } from "./preparation/MeetingAccessSummary";

type MeetingPreparationPanelProps = {
  accessToken: string;
  userSeq: string;
  createForm: CreateMeetingFormState;
  inviteCode: string;
  credentialJson: string;
  isSubmitting: boolean;
  meetingAccess: MeetingWithRtcCredential | null;
  onAccessTokenChange: (value: string) => void;
  onUserSeqChange: (value: string) => void;
  onCreateFormChange: (field: keyof CreateMeetingFormState, value: string) => void;
  onInviteCodeChange: (value: string) => void;
  onCredentialJsonChange: (value: string) => void;
  onCreateSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onJoinSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCredentialJsonSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

/** 폼 상태를 직접 소유하지 않고 독립적인 회의 입장 섹션을 조합한다. */
export const MeetingPreparationPanel = (props: MeetingPreparationPanelProps) => (
  <aside className="meeting-rail" aria-label="회의 준비 패널">
    <ConnectionSection
      accessToken={props.accessToken}
      userSeq={props.userSeq}
      onAccessTokenChange={props.onAccessTokenChange}
      onUserSeqChange={props.onUserSeqChange}
    />
    <CreateMeetingSection form={props.createForm} isSubmitting={props.isSubmitting} onChange={props.onCreateFormChange} onSubmit={props.onCreateSubmit} />
    <JoinMeetingSection inviteCode={props.inviteCode} isSubmitting={props.isSubmitting} onChange={props.onInviteCodeChange} onSubmit={props.onJoinSubmit} />

    {/* <입력 폼 패널 개발용 JSON 입장 실행 순서> 1. JSON 입장 정보 입력 form */}
    <JsonCredentialSection
      value={props.credentialJson}
      isSubmitting={props.isSubmitting}
      onChange={props.onCredentialJsonChange}
      onSubmit={props.onCredentialJsonSubmit}
    />
    {props.meetingAccess ? <MeetingAccessSummary meetingAccess={props.meetingAccess} /> : null}
  </aside>
);
