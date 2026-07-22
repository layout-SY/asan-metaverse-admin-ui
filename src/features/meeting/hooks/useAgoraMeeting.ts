import { useCallback, useEffect, useRef, useState } from "react";
import AgoraRTC, { type IAgoraRTCClient } from "agora-rtc-sdk-ng";
import { bindAgoraClientListeners, createClientListeners, detachClientListeners, type AgoraClientListeners } from "../services/agoraClientEvents";
import type { AgoraUid, RefreshRtcCredential, RtcCredential, RtcStatus } from "../types";
import { useAgoraLocalMedia } from "./useAgoraLocalMedia";
import { useAgoraParticipants } from "./useAgoraParticipants";

/**
 * Agora 세션 수명주기를 조정한다. 로컬 장치 소유권, 원격 참가자 상태,
 * SDK 이벤트 변환은 각각의 전용 모듈에서 관리한다.
 */
export const useAgoraMeeting = () => {
  const [status, setStatus] = useState<RtcStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [localUid, setLocalUid] = useState<AgoraUid | null>(null);
  const clientRef = useRef<IAgoraRTCClient | null>(null);
  const listenersRef = useRef<AgoraClientListeners | null>(null);
  const isMountedRef = useRef(true);
  const activeAttemptRef = useRef(0);
  const ownerAttemptRef = useRef<number | null>(null);
  const {
    micEnabled,
    cameraEnabled,
    videoContainerRef,
    getLocalMediaTracks,
    hasLocalMediaTracks,
    createLocalMediaTracks,
    attachLocalMediaTracks,
    releaseMediaTracks,
    releaseLocalMediaTracks,
    resetLocalMediaState,
    toggleLocalMicrophone,
    toggleLocalCamera,
  } = useAgoraLocalMedia();
  const {
    remoteParticipants,
    participantSpeakerUidKeys,
    upsertRemoteParticipant,
    removeRemoteParticipant,
    removeSpeakingParticipant,
    updateSpeakerUidKeys,
    storeRemoteVideoTrack,
    removeRemoteVideoTrack,
    bindRemoteVideoContainer,
    clearRemoteMediaRefs,
    resetParticipantState,
  } = useAgoraParticipants();

  /**
   * 현재 참가 시도가 활성화되어 있는지 확인
   */
  const isActiveJoinAttempt = useCallback((attemptId: number) => {
    return isMountedRef.current && activeAttemptRef.current === attemptId;
  }, []);

  const beginJoinAttempt = useCallback(() => {
    const nextAttemptId = activeAttemptRef.current + 1;
    activeAttemptRef.current = nextAttemptId;
    ownerAttemptRef.current = nextAttemptId;
    return nextAttemptId;
  }, []);

  const cancelJoinAttempt = useCallback(() => {
    activeAttemptRef.current += 1;
    ownerAttemptRef.current = null;
  }, []);

  /**
   * Agora RTC 클라이언트(SDK) 생성
   * 이미 생성된 클라이언트가 있으면 재사용
   */
  const getOrCreateRtcClient = useCallback(() => {
    if (!clientRef.current) {
      clientRef.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    }
    return clientRef.current;
  }, []);

  const removeClientListeners = useCallback(() => {
    if (clientRef.current && listenersRef.current) {
      detachClientListeners(clientRef.current, listenersRef.current);
    }
    listenersRef.current = null;
  }, []);

  // 회의실 퇴장(agora 이벤트 핸들러 종료 + 미디어 송출 종료 + )
  // 회의실 입장 중에 오류가 발생하거나 퇴장 요청이 들어오면 호출되어 회의실 퇴장 처리 수행
  const cleanupRtcSession = useCallback(async () => {
    const client = clientRef.current;
    const localTracks = getLocalMediaTracks();
    removeClientListeners();

    if (client && localTracks.length > 0) {
      try {
        await client.unpublish(localTracks);
      } catch {
        // unpublish가 실패해도 장치 해제와 채널 퇴장은 계속 수행해야 한다.
      }
    }

    releaseLocalMediaTracks();
    clearRemoteMediaRefs();

    if (client) {
      try {
        await client.leave();
      } catch {
        // 트랙은 이미 닫혔으므로 leave() 실패 시 로컬 정리를 재시도할 필요가 없다.
      }
    }

    if (!isMountedRef.current) return;
    resetParticipantState();
    resetLocalMediaState();
    setLocalUid(null);
  }, [clearRemoteMediaRefs, getLocalMediaTracks, releaseLocalMediaTracks, resetLocalMediaState, resetParticipantState, removeClientListeners]);

  const cleanupStaleAttempt = useCallback(
    async (attemptId: number) => {
      // 오래된 비동기 작업은 자신이 클라이언트 소유자인 동안에만 정리할 수 있다.
      if (ownerAttemptRef.current !== null && ownerAttemptRef.current !== attemptId) {
        return;
      }
      await cleanupRtcSession();
      if (ownerAttemptRef.current === attemptId) ownerAttemptRef.current = null;
    },
    [cleanupRtcSession],
  );

  /**
   * createClientListeners에서 정의한 이벤트 핸들러를 등록하고 이벤트 발생 시 핸들러를 호출
   */
  const attachClientListeners = useCallback(
    (client: IAgoraRTCClient, rtcCredential: RtcCredential, refreshRtcCredential: RefreshRtcCredential, attemptId: number) => {
      removeClientListeners();
      const listeners = createClientListeners({
        client,
        rtcCredential,
        refreshRtcCredential,
        actions: {
          isActive: () => isActiveJoinAttempt(attemptId),
          hasLocalTracks: hasLocalMediaTracks,
          onReconnecting: () => {
            setStatus("joining");
            setErrorMessage("RTC 연결을 복구하고 있습니다.");
          },
          onConnected: () => {
            setStatus("joined");
            setErrorMessage("");
          },
          onDisconnected: (reason) => {
            const suffix = reason ? ` (${reason})` : "";
            void cleanupRtcSession().finally(() => {
              if (!isActiveJoinAttempt(attemptId)) return;
              setStatus("error");
              setErrorMessage(`RTC 연결이 종료되었습니다${suffix}. 새 토큰으로 다시 참가해 주세요.`);
            });
          },
          onRemoteUserJoined: (remoteUid) => upsertRemoteParticipant(remoteUid, { hasAudio: false, hasVideo: false }),
          onRemoteAudioPublished: (remoteUid) => upsertRemoteParticipant(remoteUid, { hasAudio: true }),
          onRemoteVideoPublished: (remoteUid, remoteVideoTrack) => {
            storeRemoteVideoTrack(remoteUid, remoteVideoTrack);
            upsertRemoteParticipant(remoteUid, { hasVideo: true });
          },
          onRemoteAudioUnpublished: (remoteUid) => {
            removeSpeakingParticipant(remoteUid);
            upsertRemoteParticipant(remoteUid, { hasAudio: false });
          },
          onRemoteVideoUnpublished: (remoteUid) => {
            removeRemoteVideoTrack(remoteUid);
            upsertRemoteParticipant(remoteUid, { hasVideo: false });
          },
          onRemoteUserLeft: removeRemoteParticipant,
          onSpeakerUidKeysChanged: updateSpeakerUidKeys,
          onError: setErrorMessage,
          onTokenExpired: () => {
            setStatus("error");
            setErrorMessage("RTC 토큰이 만료되었습니다. 회의를 다시 참가해 주세요.");
          },
        },
      });
      bindAgoraClientListeners(client, listeners);
      listenersRef.current = listeners;
      return listeners;
    },
    [
      cleanupRtcSession,
      isActiveJoinAttempt,
      hasLocalMediaTracks,
      removeRemoteParticipant,
      removeSpeakingParticipant,
      removeRemoteVideoTrack,
      storeRemoteVideoTrack,
      removeClientListeners,
      upsertRemoteParticipant,
      updateSpeakerUidKeys,
    ],
  );

  // 회의실 입장(채널 입장 + 로컬 미디어 송출 준비 + 로컬 미디어 송출)
  const joinRtcChannel = useCallback(
    async (rtcCredential: RtcCredential, refreshRtcCredential: RefreshRtcCredential) => {
      if (status === "joining" || status === "joined") return;

      // 중복 실행 방지 ref(실행이 밀리는 경우, 빠른 입장/퇴장 반복 등)
      const attemptId = beginJoinAttempt();

      setStatus("joining");
      setErrorMessage("");

      // agora SDK 인스턴스 생성
      const client = getOrCreateRtcClient();

      try {
        /**
         * 이전 참가 시도가 활성화되어 있는지 확인
         * 활성화되어 있으면 이전 참가 시도를 취소
         * => 예시) 사용자가 연결을 요청했는데 급하게 다시 바꾸고 재요청 하는 경우 이전 요청을 없애는 역할
         */
        await cleanupRtcSession();
        if (!isActiveJoinAttempt(attemptId)) {
          await cleanupStaleAttempt(attemptId);
          return;
        }

        const listeners = attachClientListeners(client, rtcCredential, refreshRtcCredential, attemptId);
        const joinedLocalUid = await client.join(
          rtcCredential.appId,
          rtcCredential.channelName,
          rtcCredential.token,
          rtcCredential.localUid,
        );
        if (!isActiveJoinAttempt(attemptId)) {
          await cleanupStaleAttempt(attemptId);
          return;
        }

        setLocalUid(joinedLocalUid);

        // 채널 안 사용자들의 음량 측정기
        client.enableAudioVolumeIndicator();

        // client.remoteUsers : 내가 채널에 입장한 시점에 이미 채널에 있던 참가자 목록
        // user-joined 이벤트는 내가 들어온 이후에 새로 입장하는 사람만 알려줌. 나보다 먼저 와 있던 사람들은 이벤트가 안 오므로, 여기서 수동으로 handleUserJoined를 돌려 목록에 추가
        client.remoteUsers.forEach(listeners.handleRemoteJoined);

        // 로컬 미디어 생성
        // 해당 객체로 로컬 미디어에서 들어오는 데이터를 가져올 수 있음(송출 목적)
        // 미디어 권한 요청이 포함되어 await
        const [audioTrack, videoTrack] = await createLocalMediaTracks();

        // 위에가 비동기라 그 사이에 새 요청이 들어오는 것을 방지
        if (!isActiveJoinAttempt(attemptId)) {
          releaseMediaTracks([audioTrack, videoTrack]);
          await cleanupStaleAttempt(attemptId);
          return;
        }

        // 로컬 미디어 송출 준비
        attachLocalMediaTracks(audioTrack, videoTrack);

        // 로컬 미디어 송출
        await client.publish([audioTrack, videoTrack]);

        if (!isActiveJoinAttempt(attemptId)) {
          await cleanupStaleAttempt(attemptId);
          return;
        }
        setStatus("joined");
      } catch (error) {
        if (!isActiveJoinAttempt(attemptId)) {
          await cleanupStaleAttempt(attemptId);
          return;
        }
        await cleanupRtcSession();
        if (!isMountedRef.current) return;
        setStatus("error");
        setErrorMessage(getRtcErrorMessage(error));
      }
    },
    [
      cleanupRtcSession,
      cleanupStaleAttempt,
      getOrCreateRtcClient,
      isActiveJoinAttempt,
      attachLocalMediaTracks,
      createLocalMediaTracks,
      releaseMediaTracks,
      attachClientListeners,
      beginJoinAttempt,
      status,
    ],
  );

  // 회의실 퇴장(로컬 미디어 송출 종료 + 채널 퇴장)
  const leaveRtcSession = useCallback(async () => {
    if (status === "idle" || status === "leaving") return;
    cancelJoinAttempt();
    setStatus("leaving");
    setErrorMessage("");
    await cleanupRtcSession();
    if (isMountedRef.current) setStatus("idle");
  }, [cancelJoinAttempt, cleanupRtcSession, status]);

  const toggleRtcMicrophone = useCallback(async () => {
    if (status !== "joined") return;
    try {
      const enabled = await toggleLocalMicrophone();
      if (enabled === false && localUid !== null) {
        removeSpeakingParticipant(localUid);
      }
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(`마이크 상태 변경 실패: ${getRtcErrorMessage(error)}`);
    }
  }, [localUid, removeSpeakingParticipant, status, toggleLocalMicrophone]);

  const toggleRtcCamera = useCallback(async () => {
    if (status !== "joined") return;
    try {
      await toggleLocalCamera();
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(`카메라 상태 변경 실패: ${getRtcErrorMessage(error)}`);
    }
  }, [status, toggleLocalCamera]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cancelJoinAttempt();
      void cleanupRtcSession();
    };
  }, [cancelJoinAttempt, cleanupRtcSession]);

  return {
    status,
    errorMessage,
    localUid,
    micEnabled,
    cameraEnabled,
    remoteParticipants,
    participantSpeakerUidKeys,
    localVideoContainerRef: videoContainerRef,
    bindRemoteVideoContainer,
    joinRtcChannel,
    leaveRtcSession,
    toggleRtcMicrophone,
    toggleRtcCamera,
  };
};

const getRtcErrorMessage = (error: unknown) => {
  return error instanceof Error ? error.message : "RTC 처리 중 알 수 없는 오류가 발생했습니다.";
};
