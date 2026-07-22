import { useCallback, useRef, useState } from "react";
import type { IRemoteVideoTrack } from "agora-rtc-sdk-ng";
import { areParticipantKeysEqual } from "../model/activeSpeaker";
import type { AgoraUid, RemoteParticipant } from "../types";

/** 원격 참가자 입장 상태, 영상 대상, 발언자 상태를 소유한다. */
export const useAgoraParticipants = () => {
  const [remoteParticipants, setRemoteParticipants] = useState<RemoteParticipant[]>([]);
  const [participantSpeakerUidKeys, setParticipantSpeakerUidKeys] = useState<string[]>([]);
  const videoTracksRef = useRef<Map<string, IRemoteVideoTrack>>(new Map());
  const videoContainersRef = useRef<Map<string, HTMLDivElement>>(new Map());

  const playRemoteVideo = useCallback((remoteUid: AgoraUid) => {
    const remoteUidKey = createParticipantUidKey(remoteUid);
    const track = videoTracksRef.current.get(remoteUidKey);
    const container = videoContainersRef.current.get(remoteUidKey);
    if (track && container) {
      track.play(container);
    }
  }, []);

  const upsertRemoteParticipant = useCallback((remoteUid: AgoraUid, patch: Partial<Omit<RemoteParticipant, "remoteUid">>) => {
    setRemoteParticipants((current) => {
      const remoteUidKey = createParticipantUidKey(remoteUid);
      const exists = current.some((participant) => createParticipantUidKey(participant.remoteUid) === remoteUidKey);
      if (!exists) {
        return [...current, { remoteUid, hasAudio: false, hasVideo: false, ...patch }];
      }

      return current.map((participant) =>
        createParticipantUidKey(participant.remoteUid) === remoteUidKey ? { ...participant, ...patch } : participant,
      );
    });
  }, []);

  const removeSpeakingParticipant = useCallback((participantUid: AgoraUid) => {
    const participantUidKey = createParticipantUidKey(participantUid);
    setParticipantSpeakerUidKeys((currentParticipantKeys) =>
      currentParticipantKeys.includes(participantUidKey)
        ? currentParticipantKeys.filter((participantKey) => participantKey !== participantUidKey)
        : currentParticipantKeys,
    );
  }, []);

  const removeRemoteParticipant = useCallback(
    (remoteUid: AgoraUid) => {
      const remoteUidKey = createParticipantUidKey(remoteUid);
      videoTracksRef.current.delete(remoteUidKey);
      videoContainersRef.current.delete(remoteUidKey);
      setRemoteParticipants((current) => current.filter((participant) => createParticipantUidKey(participant.remoteUid) !== remoteUidKey));
      removeSpeakingParticipant(remoteUid);
    },
    [removeSpeakingParticipant],
  );

  const updateSpeakerUidKeys = useCallback((nextParticipantKeys: string[]) => {
    setParticipantSpeakerUidKeys((currentParticipantKeys) =>
      areParticipantKeysEqual(currentParticipantKeys, nextParticipantKeys) ? currentParticipantKeys : nextParticipantKeys,
    );
  }, []);

  const storeRemoteVideoTrack = useCallback(
    (remoteUid: AgoraUid, remoteVideoTrack: IRemoteVideoTrack) => {
      videoTracksRef.current.set(createParticipantUidKey(remoteUid), remoteVideoTrack);
      playRemoteVideo(remoteUid);
    },
    [playRemoteVideo],
  );

  const removeRemoteVideoTrack = useCallback((remoteUid: AgoraUid) => {
    videoTracksRef.current.delete(createParticipantUidKey(remoteUid));
  }, []);

  const bindRemoteVideoContainer = useCallback(
    (remoteUid: AgoraUid, element: HTMLDivElement | null) => {
      const remoteUidKey = createParticipantUidKey(remoteUid);
      if (!element) {
        videoContainersRef.current.delete(remoteUidKey);
        return;
      }

      videoContainersRef.current.set(remoteUidKey, element);
      playRemoteVideo(remoteUid);
    },
    [playRemoteVideo],
  );

  const clearRemoteMediaRefs = useCallback(() => {
    videoTracksRef.current.clear();
    videoContainersRef.current.clear();
  }, []);

  const resetParticipantState = useCallback(() => {
    setRemoteParticipants([]);
    setParticipantSpeakerUidKeys([]);
  }, []);

  return {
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
  };
};

const createParticipantUidKey = (participantUid: AgoraUid) => String(participantUid);
