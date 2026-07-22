import { useCallback, useRef, useState } from "react";
import AgoraRTC, { type ICameraVideoTrack, type IMicrophoneAudioTrack } from "agora-rtc-sdk-ng";

export type LocalMediaTrack = IMicrophoneAudioTrack | ICameraVideoTrack;

/** 로컬 카메라·마이크 트랙과 미리보기 컨테이너를 소유한다. */
export const useAgoraLocalMedia = () => {
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const audioTrackRef = useRef<IMicrophoneAudioTrack | null>(null);
  const videoTrackRef = useRef<ICameraVideoTrack | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);

  const getLocalMediaTracks = useCallback(() => {
    return [audioTrackRef.current, videoTrackRef.current].filter((track): track is LocalMediaTrack => track !== null);
  }, []);

  // 로컬 미디어가 실행 중인 지 여부 체크
  const hasLocalMediaTracks = useCallback(() => {
    return audioTrackRef.current !== null && videoTrackRef.current !== null;
  }, []);

  /**
   * 로컬 미디어 생성
   * 미디어 권한 요청이 포함되어 await
   */
  const createLocalMediaTracks = useCallback(() => {
    return AgoraRTC.createMicrophoneAndCameraTracks();
  }, []);

  // 로컬 미디어 송출 전 로컬 미디어 준비(로컬 미디어 생성 후 미리보기 컨테이너에 연결)
  const attachLocalMediaTracks = useCallback((audioTrack: IMicrophoneAudioTrack, videoTrack: ICameraVideoTrack) => {
    audioTrackRef.current = audioTrack;
    videoTrackRef.current = videoTrack;
    setMicEnabled(true);
    setCameraEnabled(true);

    // 미리보기(로컬에서 내 영상 화면 보기)를 DOM에 연결
    // 즉, 여기서 current는 미리보기 컨테이너의 DOM 요소를 가리킴
    if (videoContainerRef.current) {
      videoTrack.play(videoContainerRef.current);
    }
  }, []);

  // 로컬 미디어 송출 종료(로컬 미디어 송출 준비 취소)
  const releaseLocalMediaTracks = useCallback(() => {
    releaseMediaTracks(getLocalMediaTracks());
    audioTrackRef.current = null;
    videoTrackRef.current = null;
  }, [getLocalMediaTracks]);

  const resetLocalMediaState = useCallback(() => {
    setMicEnabled(true);
    setCameraEnabled(true);
  }, []);

  const toggleLocalMicrophone = useCallback(async () => {
    const track = audioTrackRef.current;
    if (!track) {
      return null;
    }

    const nextEnabled = !micEnabled;
    await track.setEnabled(nextEnabled);
    setMicEnabled(nextEnabled);
    return nextEnabled;
  }, [micEnabled]);

  const toggleLocalCamera = useCallback(async () => {
    const track = videoTrackRef.current;
    if (!track) {
      return null;
    }

    const nextEnabled = !cameraEnabled;
    await track.setEnabled(nextEnabled);
    setCameraEnabled(nextEnabled);
    return nextEnabled;
  }, [cameraEnabled]);

  return {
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
  };
};

const releaseMediaTracks = (tracks: LocalMediaTrack[]) => {
  tracks.forEach((track) => {
    try {
      track.stop();
      track.close();
    } catch {
      // 한 장치의 정리 실패로 다른 장치가 점유되지 않도록 나머지 정리를 계속한다.
    }
  });
};
