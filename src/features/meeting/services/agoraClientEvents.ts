import type { ConnectionDisconnectedReason, ConnectionState, IAgoraRTCClient, IAgoraRTCRemoteUser, IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { getSpeakerUidKeys, type ParticipantVolume } from "../model/activeSpeaker";
import type { AgoraUid, RefreshRtcCredential, RtcCredential } from "../types";

type MediaType = "audio" | "video" | "datachannel";
type AgoraVolumeData = {
  uid: AgoraUid;
  level: number;
};

export type AgoraClientListeners = {
  handleRtcConnectionChange: (currentState: ConnectionState, previousState: ConnectionState, reason?: ConnectionDisconnectedReason) => void;
  handleRemoteJoined: (remoteUser: IAgoraRTCRemoteUser) => void;
  handleRemotePublished: (remoteUser: IAgoraRTCRemoteUser, mediaType: MediaType) => void;
  handleRemoteUnpublished: (remoteUser: IAgoraRTCRemoteUser, mediaType: MediaType) => void;
  handleRemoteLeft: (remoteUser: IAgoraRTCRemoteUser) => void;
  handleVolumeIndicator: (agoraVolumeData: AgoraVolumeData[]) => void;
  handleTokenWillExpire: () => void;
  handleTokenDidExpire: () => void;
};

type AgoraClientEventActions = {
  isActive: () => boolean;
  hasLocalTracks: () => boolean;
  onReconnecting: () => void;
  onConnected: () => void;
  onDisconnected: (reason?: ConnectionDisconnectedReason) => void;
  onRemoteUserJoined: (remoteUid: AgoraUid) => void;
  onRemoteAudioPublished: (remoteUid: AgoraUid) => void;
  onRemoteVideoPublished: (remoteUid: AgoraUid, remoteVideoTrack: IRemoteVideoTrack) => void;
  onRemoteAudioUnpublished: (remoteUid: AgoraUid) => void;
  onRemoteVideoUnpublished: (remoteUid: AgoraUid) => void;
  onRemoteUserLeft: (remoteUid: AgoraUid) => void;
  onSpeakerUidKeysChanged: (participantUidKeys: string[]) => void;
  onError: (message: string) => void;
  onTokenExpired: () => void;
};

type CreateAgoraClientListenersOptions = {
  client: IAgoraRTCClient;
  rtcCredential: RtcCredential;
  refreshRtcCredential: RefreshRtcCredential;
  actions: AgoraClientEventActions;
};

/**
 * Agora SDK의 이벤트 발생을 받아 앱 내부에서 할 동작 정의.
 * 이 경계를 React 외부에 두어 SDK 이벤트 시그니처가 UI 훅으로 노출되지 않도록 함
 */
export const createClientListeners = ({ client, rtcCredential, refreshRtcCredential, actions }: CreateAgoraClientListenersOptions): AgoraClientListeners => {
  // 연결 상태 감지
  const handleRtcConnectionChange = (currentState: ConnectionState, _previousState: ConnectionState, reason?: ConnectionDisconnectedReason) => {
    if (!actions.isActive()) return;
    if (currentState === "RECONNECTING") {
      actions.onReconnecting();
      return;
    }
    if (currentState === "CONNECTED" && actions.hasLocalTracks()) {
      actions.onConnected();
      return;
    }
    if (currentState === "DISCONNECTED" && reason !== "LEAVE") {
      actions.onDisconnected(reason);
    }
  };

  // 사용자 참가 이벤트 처리
  const handleRemoteJoined = (remoteUser: IAgoraRTCRemoteUser) => {
    if (actions.isActive()) actions.onRemoteUserJoined(remoteUser.uid);
  };

  // 사용자 미디어 발행 이벤트 처리
  const handleRemotePublished = (remoteUser: IAgoraRTCRemoteUser, mediaType: MediaType) => {
    if (mediaType === "audio") {
      void client
        .subscribe(remoteUser, "audio")
        .then((remoteAudioTrack) => {
          if (!actions.isActive()) return;
          remoteAudioTrack.play();
          actions.onRemoteAudioPublished(remoteUser.uid);
        })
        .catch((error: unknown) => {
          if (actions.isActive()) {
            actions.onError(`원격 오디오 구독 실패: ${getAgoraErrorMessage(error)}`);
          }
        });
      return;
    }

    if (mediaType === "video") {
      void client
        .subscribe(remoteUser, "video")
        .then((remoteVideoTrack) => {
          if (actions.isActive()) actions.onRemoteVideoPublished(remoteUser.uid, remoteVideoTrack);
        })
        .catch((error: unknown) => {
          if (actions.isActive()) {
            actions.onError(`원격 비디오 구독 실패: ${getAgoraErrorMessage(error)}`);
          }
        });
    }
  };

  const handleRemoteUnpublished = (remoteUser: IAgoraRTCRemoteUser, mediaType: MediaType) => {
    if (!actions.isActive()) return;
    if (mediaType === "audio") actions.onRemoteAudioUnpublished(remoteUser.uid);
    if (mediaType === "video") actions.onRemoteVideoUnpublished(remoteUser.uid);
  };

  const handleRemoteLeft = (remoteUser: IAgoraRTCRemoteUser) => {
    if (actions.isActive()) actions.onRemoteUserLeft(remoteUser.uid);
  };

  const handleVolumeIndicator = (agoraVolumeData: AgoraVolumeData[]) => {
    if (actions.isActive()) {
      const participantVolumes: ParticipantVolume[] = agoraVolumeData.map(({ uid: participantUid, level }) => ({ participantUid, level }));
      actions.onSpeakerUidKeysChanged(getSpeakerUidKeys(participantVolumes));
    }
  };

  const handleTokenWillExpire = () => {
    if (!actions.isActive()) return;
    void refreshRtcCredential(rtcCredential.localUid)
      .then((refreshedRtcCredential) => {
        if (actions.isActive()) return client.renewToken(refreshedRtcCredential.token);
        return undefined;
      })
      .catch((error: unknown) => {
        if (actions.isActive()) {
          actions.onError(`RTC 토큰 갱신 실패: ${getAgoraErrorMessage(error)}`);
        }
      });
  };

  const handleTokenDidExpire = () => {
    if (actions.isActive()) actions.onTokenExpired();
  };

  return {
    handleRtcConnectionChange,
    handleRemoteJoined,
    handleRemotePublished,
    handleRemoteUnpublished,
    handleRemoteLeft,
    handleVolumeIndicator,
    handleTokenWillExpire,
    handleTokenDidExpire,
  };
};

export const bindAgoraClientListeners = (client: IAgoraRTCClient, listeners: AgoraClientListeners) => {
  client.on("connection-state-change", listeners.handleRtcConnectionChange);
  client.on("user-joined", listeners.handleRemoteJoined);
  client.on("user-published", listeners.handleRemotePublished);
  client.on("user-unpublished", listeners.handleRemoteUnpublished);
  client.on("user-left", listeners.handleRemoteLeft);
  client.on("volume-indicator", listeners.handleVolumeIndicator);
  client.on("token-privilege-will-expire", listeners.handleTokenWillExpire);
  client.on("token-privilege-did-expire", listeners.handleTokenDidExpire);
};

export const detachClientListeners = (client: IAgoraRTCClient, listeners: AgoraClientListeners) => {
  client.off("connection-state-change", listeners.handleRtcConnectionChange);
  client.off("user-joined", listeners.handleRemoteJoined);
  client.off("user-published", listeners.handleRemotePublished);
  client.off("user-unpublished", listeners.handleRemoteUnpublished);
  client.off("user-left", listeners.handleRemoteLeft);
  client.off("volume-indicator", listeners.handleVolumeIndicator);
  client.off("token-privilege-will-expire", listeners.handleTokenWillExpire);
  client.off("token-privilege-did-expire", listeners.handleTokenDidExpire);
};

const getAgoraErrorMessage = (error: unknown) => (error instanceof Error ? error.message : "알 수 없는 오류");
