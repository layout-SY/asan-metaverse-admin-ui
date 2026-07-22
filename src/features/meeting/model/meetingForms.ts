import type { CreateMeetingRequest, CreateMeetingFormState, JoinMeetingRequest } from "../types";

export type ValidationResult<TRequest> =
  | {
      ok: true;
      request: TRequest;
    }
  | {
      ok: false;
      message: string;
    };

export const createInitialMeetingForm = (): CreateMeetingFormState => ({
  title: "",
  description: "",
  expiresAt: createDefaultExpiryInput(),
  representativeImageUrl: "",
});

export const validateCreateMeetingForm = (form: CreateMeetingFormState, userSeqInput: string): ValidationResult<CreateMeetingRequest> => {
  const title = form.title.trim();
  const description = form.description.trim();
  const expiresAtInput = form.expiresAt.trim();
  const representativeImageUrl = form.representativeImageUrl.trim();
  const userSeq = userSeqInput.trim();

  if (!userSeq) {
    return {
      ok: false,
      message: "사용자 Seq를 입력해 주세요.",
    };
  }

  if (!title) {
    return {
      ok: false,
      message: "회의 제목을 입력해 주세요.",
    };
  }

  if (!expiresAtInput) {
    return {
      ok: false,
      message: "만료 시간을 선택해 주세요.",
    };
  }

  const expiresAtDate = new Date(expiresAtInput);

  if (Number.isNaN(expiresAtDate.getTime())) {
    return {
      ok: false,
      message: "만료 시간 형식이 올바르지 않습니다.",
    };
  }

  if (expiresAtDate.getTime() <= Date.now()) {
    return {
      ok: false,
      message: "만료 시간은 현재보다 이후여야 합니다.",
    };
  }

  return {
    ok: true,
    request: {
      title,
      mode: "video",
      hostUserSeq: userSeq,
      scheduledEnd: expiresAtDate.toISOString(),
      ...(description ? { description } : {}),
      ...(representativeImageUrl ? { thumbnailUrl: representativeImageUrl } : {}),
    },
  };
};

export const validateJoinMeetingForm = (inviteCode: string, userSeqInput: string): ValidationResult<JoinMeetingRequest> => {
  const trimmedInviteCode = inviteCode.trim().toUpperCase();
  const userSeq = userSeqInput.trim();

  if (!userSeq) {
    return {
      ok: false,
      message: "사용자 Seq를 입력해 주세요.",
    };
  }

  if (!trimmedInviteCode) {
    return {
      ok: false,
      message: "초대 코드를 입력해 주세요.",
    };
  }

  return {
    ok: true,
    request: {
      userSeq,
    },
  };
};

const createDefaultExpiryInput = () => {
  const date = new Date(Date.now() + 60 * 60 * 1000);
  const timezoneOffsetMs = date.getTimezoneOffset() * 60 * 1000;
  return new Date(date.getTime() - timezoneOffsetMs).toISOString().slice(0, 16);
};
