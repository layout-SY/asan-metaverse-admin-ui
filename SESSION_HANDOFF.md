# Agora Meeting Frontend Session Handoff

## 1. 문서 목적

이 문서는 현재 `agora-test` 프로젝트의 작업 맥락을 다른 프로젝트와 새 채팅 세션으로 전달하기 위한 인수인계 문서다. 대화 원문 대신 이 문서와 관련 소스·계약 문서를 읽으면 기존 결정 사항을 유지하면서 작업을 이어갈 수 있어야 한다.

- 작성 기준일: 2026-07-22
- 원본 작업 경로: `/Users/okand/SynologyDrive/agora-test`
- 현재 브랜치: `main`
- Git 상태: 아직 최초 커밋이 없고 전체 파일이 미추적 상태다.
- 비밀 정보: Access Token, RTC Token, App Certificate, 실제 환경변수 값은 이 문서에 포함하지 않는다.

## 2. 새 세션 시작 지침

새 프로젝트에서 다음 순서로 시작한다.

1. 대상 프로젝트의 `AGENTS.md`와 적용되는 `SKILL.md`를 먼저 읽는다.
2. 이 문서를 읽고 현재 구현과 대상 프로젝트 구조의 차이를 확인한다.
3. `docs/meeting-api-contract.md`, `docs/agora-rtc-contract.md`, `docs/meeting-architecture.md`를 읽는다.
4. 대상 프로젝트의 기존 API client, 인증, 공용 컴포넌트, 상태 관리 방식을 우선 재사용한다.
5. 원본 파일을 그대로 덮어쓰지 말고 타입·API·Hook·UI 순서로 이식한다.
6. 실제 서버 계약과 대상 프로젝트의 환경변수 이름을 다시 확인한다.

새 채팅에서 사용할 권장 시작 프롬프트:

```text
대상 프로젝트의 AGENTS.md와 SESSION_HANDOFF.md를 먼저 읽어.
현재 프로젝트의 기존 구조와 공용 자산을 탐색한 뒤,
handoff에 기록된 API/Agora 계약과 명명 규칙을 유지하며 기능을 이식해.
원본 프로젝트의 React/Vite 구조를 그대로 강제하지 말고 대상 프로젝트 패턴을 우선해.
```

## 3. 현재 프로젝트의 실제 기술 상태

`package.json`을 기준으로 한 실제 설치 버전이다. 운영 지침에 적힌 목표 버전과 다를 수 있으므로 코드를 옮길 때 대상 프로젝트의 실제 패키지를 기준으로 판단한다.

| 항목 | 현재 값 |
|---|---|
| React | `19.2.7` |
| React DOM | `19.2.7` |
| Vite | `8.1.1` |
| TypeScript | `6.0.2` |
| Agora Web SDK | `agora-rtc-sdk-ng 4.24.6` |
| 아이콘 | `lucide-react 1.25.0` |
| HTTP | 브라우저 `fetch` |
| 상태 관리 | React local state와 전용 Hook |
| 테스트 | Node test runner + TypeScript strip types |

현재 구현에는 Jotai, React Router, Axios가 연결되어 있지 않다. 대상 프로젝트가 해당 도구를 사용한다면 API와 화면 상태를 대상 프로젝트 방식으로 다시 연결한다.

## 4. 구현된 사용자 흐름

### 회의 생성

1. 사용자가 Access Token과 사용자 Seq를 입력한다.
2. 제목, 설명, 종료 시간, 대표 이미지 URL을 입력한다.
3. 프론트가 회사 서버의 회의 생성 API를 호출한다.
4. 서버 response를 `MeetingWithRtcCredential`로 파싱한다.
5. `rtcCredential`로 Agora 채널에 입장한다.
6. 카메라·마이크 Track을 생성하고 publish한다.
7. 서버가 발급한 초대 코드를 화면에 표시한다.

### 초대 코드 참가

1. 다른 사용자가 자신의 사용자 Seq와 초대 코드를 입력한다.
2. 초대 참가 API를 호출한다.
3. credential-only response 또는 meeting 포함 response를 파싱한다.
4. 참가자별 `localUid`와 RTC Token으로 같은 Agora 채널에 입장한다.
5. 원격 사용자의 입장과 publish 이벤트를 받아 영상·음성을 구독한다.

### 개발용 JSON 입장

- 서버의 공통 envelope 전체를 입력할 수 있다.
- envelope의 `data` 객체만 입력할 수도 있다.
- 내부 `MeetingWithRtcCredential` 형태도 입력할 수 있다.
- 내부 credential은 `localUid`를 사용한다.
- 과거 JSON의 `rtcCredential.uid`는 parser 입력 경계에서만 호환한다.
- 개발용 JSON 경로는 새 Token을 서버에서 발급받지 않으므로 실제 Token 갱신 용도로 사용하면 안 된다.

### 회의 중

- 로컬 카메라·마이크 활성화와 토글
- 원격 사용자 presence 표시
- 원격 audio/video subscribe 및 play
- 연결 끊김과 재연결 상태 처리
- Token 만료 임박 시 회사 API를 통한 갱신
- Agora 음량 이벤트를 이용한 발언자 테두리 강조
- 퇴장과 컴포넌트 해제 시 Track, listener, 참가자 상태 정리

## 5. 핵심 개념과 명명 결정

### Meeting, Channel, RTC Session

- `Meeting`: 회사 서버 DB에 지속되는 회의 정보다.
- `Channel`: Agora에서 참가자들이 실시간 미디어를 송수신하는 공간이다.
- `MeetingWithRtcCredential`: Meeting과 현재 사용자의 RTC 인증을 결합한 데이터다. 세션이 아니다.
- RTC session: 한 브라우저 클라이언트가 `join()`한 뒤 `leave()`할 때까지의 연결 생명주기다.
- RTC Token을 갱신해도 같은 RTC session이 유지된다. Token 유효기간은 세션 식별자가 아니다.
- 마지막 사용자가 퇴장해 Agora 채널이 사라져도 회사 서버의 Meeting은 정책에 따라 계속 유효할 수 있다.

### 회의 접근 정보 명명

```ts
type MeetingWithRtcCredential = {
  meeting: Meeting
  rtcCredential: RtcCredential
}
```

- 일반 내부 값: `meetingAccess`
- 회의 생성 결과: `createdMeetingAccess`
- 초대 참가 결과: `joinedMeetingAccess`
- Token 갱신 결과: `refreshedMeetingAccess`
- UI prop: `meetingAccess`
- 포괄적인 `session`, `nextSession`은 이 결합 데이터에 사용하지 않는다.

실제 연결 생명주기를 나타내는 `cleanupRtcSession`, `leaveRtcSession`에는 `Session`을 사용할 수 있다. Agora 입장 동작은 채널 입장이라는 의미를 드러내기 위해 `joinRtcChannel`을 사용한다.

### Request/Response 경계

회사 웹서버로 보내는 타입과 값에는 `Request`, 서버에서 받는 타입과 값에는 `Response`를 붙인다.

```ts
CreateMeetingRequest
CreateMeetingResponse
JoinMeetingRequest
JoinMeetingResponse
RefreshRtcTokenRequest
RefreshRtcTokenResponse

createMeetingRequest
joinMeetingRequest
refreshRtcTokenRequest
meetingApiResponse
meetingResponse
rtcCredentialResponse
```

파서가 검증과 변환을 끝낸 애플리케이션 내부 데이터에서는 `Request`와 `Response`를 제거한다.

```text
meetingApiResponse
  -> parseMeetingApiResponse()
  -> meetingAccess: MeetingWithRtcCredential
```

서버가 정한 JSON 필드인 `data`, `uid`, `agoraUid`, `rtcToken`은 wire contract이므로 임의로 변경하지 않는다. parser에서 내부 명칭으로 변환한다.

### UID 역할 구분

- `localUid`: 현재 브라우저에서 Agora 채널에 입장한 사용자 UID
- `remoteUid`: 채널에 참가한 다른 사용자의 UID
- `participantUid`: 로컬과 원격 사용자 모두가 될 수 있는 UID
- `AgoraUid`: `number | string` 타입 자체

서버 response의 `uid` 또는 `agoraUid`는 `RtcCredential.localUid`로 변환한다. Agora SDK의 `IAgoraRTCRemoteUser.uid`는 SDK 고정 필드이므로 이벤트 adapter에서만 읽고 내부 action에는 `remoteUid`로 전달한다. `volume-indicator`는 로컬과 원격을 모두 포함할 수 있으므로 `participantUid`로 변환한다.

## 6. 회사 회의 API 계약

### 환경변수

```bash
VITE_API_BASE_URL=https://api.example.com
```

- 실제 값은 `.env.local` 등에 두며 Git에 커밋하지 않는다.
- 코드가 URL 끝의 `/`와 `/docs`를 제거한다.
- Access Token이 있으면 `Authorization: Bearer <token>`을 추가한다.
- 현재 개발 환경에서는 Access Token 입력이 선택값이며 `hostUserSeq` 또는 `userSeq`를 request body로 전달한다.

### Endpoint

| 기능 | Method | Endpoint | Request | Response |
|---|---|---|---|---|
| 회의 생성 | POST | `/v1/api/admin/agora/meetings` | `CreateMeetingRequest` | `CreateMeetingResponse` |
| 초대 참가 | POST | `/v1/api/admin/agora/meetings/invite/:code/join` | `JoinMeetingRequest` | `JoinMeetingResponse` |
| 회의 ID 참가·갱신 | POST | `/v1/api/admin/agora/meetings/:id/join` | `RefreshRtcTokenRequest` | `RefreshRtcTokenResponse` |

### 공통 response envelope

```ts
type MeetingApiResponse<TResponseData> = {
  success: boolean
  code: number
  status: number
  message: string
  data: TResponseData
  timestamp: string
}
```

현재 구현은 HTTP `response.ok`로 성공 여부를 판단한다. JSON envelope의 `success`, `code`, `status`, `timestamp`는 별도로 검증하지 않는다. 오류 시 `message`, `error`, 기본 메시지 순으로 사용자 메시지를 선택한다.

### 생성 request

```ts
type CreateMeetingRequest = {
  title: string
  description?: string
  thumbnailUrl?: string
  mode: 'video'
  hostUserSeq: string
  scheduledEnd: string
}
```

### 참가·갱신 request

```ts
type JoinMeetingRequest = {
  userSeq: string
}

type RefreshRtcTokenRequest = {
  userSeq: string
}
```

### RTC response 호환 필드

서버 endpoint에 따라 아래 두 이름 조합을 모두 지원한다.

| 의미 | 허용 response 필드 | 내부 필드 |
|---|---|---|
| Agora UID | `uid` 또는 `agoraUid` | `localUid` |
| RTC Token | `rtcToken` 또는 `token` | `token` |
| 채널명 | response 최상위 `channelName` 또는 `meeting.channelName` | `channelName` |
| Token 만료 | `expiresAt` | `tokenExpiresAt` |

생성 response는 `data.meeting`과 같은 `data` 레벨의 RTC credential을 결합한다. 초대 참가 response는 meeting 없이 credential만 반환할 수 있으며, 이 경우 프론트가 초대 코드 기반의 임시 Meeting을 생성한다.

전체 필드와 예시는 `docs/meeting-api-contract.md`를 기준으로 한다.

## 7. Agora RTC 계약

### Client와 채널 입장

```ts
const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' })

const joinedLocalUid = await client.join(
  rtcCredential.appId,
  rtcCredential.channelName,
  rtcCredential.token,
  rtcCredential.localUid,
)
```

`join()`은 회의 객체나 채널 상태 객체가 아니라 실제 입장에 사용된 Agora UID를 반환한다.

### 로컬 미디어

```ts
const [audioTrack, videoTrack] =
  await AgoraRTC.createMicrophoneAndCameraTracks()

await client.publish([audioTrack, videoTrack])
```

채널 연결과 카메라·마이크 송출은 별도 단계다. `join()` 성공만으로 영상이 송출되지 않는다.

### 구독 이벤트

| 이벤트 | 현재 처리 |
|---|---|
| `connection-state-change` | 재연결, 연결 완료, 비정상 종료 처리 |
| `user-joined` | 원격 참가자 presence 추가 |
| `user-published` | audio/video subscribe와 play |
| `user-unpublished` | 원격 media 상태와 Track 제거 |
| `user-left` | 원격 참가자와 발언 상태 제거 |
| `volume-indicator` | 음량 60 초과 참가자 강조 |
| `token-privilege-will-expire` | 회사 API에서 Token을 갱신하고 `renewToken()` 호출 |
| `token-privilege-did-expire` | 오류 상태 표시 |

채널 입장 직후 `client.remoteUsers`를 읽어 이미 입장해 있던 사용자도 동기화한다. 이후 입장은 `user-joined` 이벤트로 반영한다.

### 발언자 감지

- `enableAudioVolumeIndicator()`를 채널 입장 후 활성화한다.
- Agora가 약 2초마다 제공하는 음량의 `level > 60`을 발언 기준으로 사용한다.
- 여러 참가자가 기준을 넘으면 모두 강조한다.
- UID 목록이 실제로 달라질 때만 React 상태를 변경한다.
- 음소거, unpublish, 퇴장, RTC cleanup 시 강조 상태를 제거한다.
- `prefers-reduced-motion` 환경에서는 과도한 애니메이션을 사용하지 않는다.

전체 SDK 파라미터와 이벤트 payload는 `docs/agora-rtc-contract.md`를 기준으로 한다.

## 8. 해결한 주요 문제

### 두 브라우저에서 원격 0명으로 표시

확인된 원인은 두 종류였다.

1. 두 브라우저가 같은 Agora UID를 사용하면 Agora에서 독립 참가자로 구분되지 않는다.
2. 서로 다른 UID를 사용해도 `user-published`만 참가자 기준으로 사용하면 publish 전 사용자 또는 이벤트 타이밍에 따라 presence를 놓칠 수 있다.

현재 해결 방식:

- 서버가 사용자별로 다른 UID와 Token을 발급해야 한다.
- `user-joined`로 presence를 추가한다.
- join 직후 `client.remoteUsers` snapshot을 동기화한다.
- `user-published`는 media subscribe 책임만 담당한다.
- `user-left`에서 원격 참가자를 제거한다.
- `connection-state-change`로 실제 연결 종료와 UI 상태를 동기화한다.

실제 검증에서는 userSeq 2와 userSeq 8이 서로 다른 Agora UID로 같은 채널에 입장했고, 양쪽에서 원격 1명과 상대 영상을 확인했다.

### 같은 UID 사용

동일 채널에서 두 브라우저가 같은 UID를 사용하면 서로 다른 참가자로 취급할 수 없다. 개발용 JSON의 credential을 여러 창에서 재사용하지 않는다. 초대 참가 API는 참가 사용자별 credential을 새로 발급해야 한다.

### 연결은 성공하지만 영상이 없음

Agora `join()`과 미디어 publish는 별개다. 로컬 Track 생성과 publish가 필요하고, 원격에서는 `user-published`에서 subscribe 후 `play()`해야 한다.

## 9. 소스 구조와 책임

```text
src/features/meeting/
├── MeetingPage.tsx
├── types.ts
├── components/
│   ├── MeetingPreparationPanel.tsx
│   ├── MeetingStage.tsx
│   ├── preparation/
│   │   ├── ConnectionSection.tsx
│   │   ├── CreateMeetingSection.tsx
│   │   ├── JoinMeetingSection.tsx
│   │   ├── JsonCredentialSection.tsx
│   │   └── MeetingAccessSummary.tsx
│   └── stage/
│       ├── MeetingControls.tsx
│       ├── MeetingStageHeader.tsx
│       └── MeetingVideoGrid.tsx
├── hooks/
│   ├── useAgoraMeeting.ts
│   ├── useAgoraLocalMedia.ts
│   └── useAgoraParticipants.ts
├── model/
│   ├── activeSpeaker.ts
│   └── meetingForms.ts
└── services/
    ├── agoraClientEvents.ts
    ├── meetingApi.ts
    └── meetingApiParser.ts
```

| 파일 | 책임 |
|---|---|
| `MeetingPage.tsx` | 폼 상태, API 진입, `meetingAccess`, 화면 조합 |
| `types.ts` | 도메인 타입과 회사 API Request/Response 계약 |
| `meetingApi.ts` | endpoint 호출, header, JSON response 진입점 |
| `meetingApiParser.ts` | unknown response 검증과 내부 모델 변환 |
| `useAgoraMeeting.ts` | RTC join/reconnect/leave/cleanup orchestration |
| `useAgoraLocalMedia.ts` | 로컬 Track 생성, 재생, 토글, 해제 |
| `useAgoraParticipants.ts` | 원격 presence, Track Map, 발언자 상태 |
| `agoraClientEvents.ts` | Agora callback을 역할이 명확한 내부 action으로 변환 |
| `activeSpeaker.ts` | 음량 임계값, UID key 계산, 상태 동등성 비교 |
| `meetingForms.ts` | 폼 검증과 API Request 생성 |
| `MeetingPreparationPanel.tsx` | 접속·생성·참가·JSON·접근 정보 섹션 조합 |
| `MeetingStage.tsx` | 헤더·영상 그리드·회의 컨트롤 조합 |

## 10. RTC 생명주기 불변식

### Join attempt guard

`join`, 장치 권한 요청, `publish`는 비동기다. 사용자가 중간에 퇴장하거나 새 요청을 시작할 수 있으므로 각 주요 `await` 뒤에서 현재 attempt ID를 확인한다. 오래된 작업은 자신이 아직 client owner일 때만 cleanup할 수 있다.

### Cleanup 순서

1. Agora listener 제거
2. 로컬 Track unpublish
3. 로컬 Track stop/close
4. 원격 Track과 DOM ref 제거
5. Agora channel leave
6. React 참가자와 로컬 상태 초기화

일부 단계가 실패해도 다음 정리는 계속한다. 카메라와 마이크 점유를 남기지 않는 것이 우선이다.

### Token 갱신

- 생성 경로: meeting ID join endpoint를 다시 호출한다.
- 초대 경로: invite join endpoint를 같은 사용자 Seq로 다시 호출한다.
- 새 response에서 `rtcCredential.token`을 얻어 `client.renewToken()`에 전달한다.
- App ID, channelName, localUid는 갱신 과정에서 변경하지 않는 것을 전제로 한다.
- 장기적으로는 서버에 전용 RTC Token 갱신 endpoint를 추가하는 것이 적절하다.

## 11. 코드 작성 규칙

- TypeScript `any`를 사용하지 않고 외부 데이터는 `unknown`에서 좁힌다.
- 구조 타입은 `type` alias를 우선한다.
- 페이지, Hook, callback, helper는 arrow function을 사용한다.
- 주요 exported 기능을 파일 상단에 둔다.
- reader, formatter, key 변환, 오류 변환 같은 보조 함수는 파일 하단에 둔다.
- 함수명은 가능하면 25자를 넘지 않으며 대상과 동작을 함께 표현한다.
- 함수 인자와 변수도 역할을 드러내야 한다.
- 코드 주석은 한글로 작성하되 SDK 메서드명과 타입명은 원문을 유지한다.
- 주요 lifecycle과 비자명한 동시성 제어에만 주석을 작성한다.
- 기존 프로젝트의 재사용 컴포넌트와 Hook을 먼저 탐색한다.
- App Certificate와 실제 Token을 프론트 소스나 문서에 기록하지 않는다.

## 12. 실행과 검증

### 설치

```bash
npm install
```

### 환경변수

```bash
VITE_API_BASE_URL=https://api.example.com
```

### 개발 서버

```bash
npm run dev
```

### 품질 명령

```bash
npm test
npm run lint
npm run build
```

마지막 검증 결과:

- 테스트: 6건 통과
- lint: 통과
- TypeScript + Vite build: 통과
- 알려진 build warning: Agora SDK가 포함된 JavaScript chunk가 약 1.74MB로 500kB 경고를 발생시킨다.

테스트 범위:

- 발언자 음량 임계값과 UID 목록 비교
- 생성 API response 파싱
- credential-only 초대 참가 response 파싱
- 내부 `localUid` 개발 JSON 파싱
- 과거 `uid` 개발 JSON 입력 호환

## 13. 아직 구현하지 않은 범위

- 실제 로그인 화면과 Access Token 자동 관리
- Jotai 기반 전역 인증 상태
- React Router 기반 페이지 분리
- 회사 WebSocket 문자 채팅
- 파일 공유
- 참가자 권한과 moderator 기능
- 장치 선택
- 화면 공유
- 녹화
- 서버 Webhook 구현
- ACTIVE, EMPTY, ENDED 상태 정책의 프론트 표시
- 두 브라우저 자동 E2E 테스트
- 전용 RTC Token 갱신 endpoint

서버 Webhook과 App Certificate 기반 Token 서명은 프론트가 아니라 회사 서버 책임이다.

## 14. 알려진 리스크와 후속 제안

### P0: 인증과 운영 보안

- 현재 사용자 Seq를 request body로 직접 입력한다.
- 운영 전 Access Token에서 사용자 identity를 서버가 결정하도록 전환해야 한다.
- 개발용 JSON 입장 UI는 production build에서 숨기거나 제거하는 정책이 필요하다.

### P0: Token 갱신 계약

- 현재 join endpoint 재호출로 Token을 갱신한다.
- 서버와 전용 갱신 endpoint, 만료 시간, role 유지 정책을 확정해야 한다.

### P1: 실제 다중 클라이언트 검증

- 서로 다른 계정과 UID로 join, publish, subscribe, renew, leave를 자동 검증하는 E2E가 필요하다.
- 동일 UID 재사용과 만료 Token 테스트를 별도 시나리오로 둔다.

### P1: SDK bundle 분리

- Agora SDK 때문에 초기 bundle이 크다.
- 회의 route 또는 입장 시점 dynamic import를 검토한다.
- 대상 프로젝트에 Router가 있다면 회의 route lazy loading을 우선한다.

### P2: 상태 모델 확장

- 화면 공유, 녹화, moderator role이 추가되면 명시적 RTC state machine 또는 adapter 확장을 검토한다.
- 현재 기능 범위에서는 추가 전역 추상화를 만들지 않는다.

## 15. 다른 프로젝트로 이식할 때의 권장 순서

### 1단계: 계약 이식

- `types.ts`의 필요한 도메인 타입과 Request/Response 타입을 대상 프로젝트 DTO 위치에 맞게 옮긴다.
- 대상 서버의 endpoint와 response가 동일한지 확인한다.
- `meetingApiParser.ts`와 parser 테스트를 먼저 통과시킨다.

### 2단계: Agora 서비스 이식

- `agora-rtc-sdk-ng` 버전을 확인한다.
- `agoraClientEvents.ts`, `activeSpeaker.ts`를 이식한다.
- 대상 프로젝트의 에러 처리와 로깅 방식에 연결한다.

### 3단계: Hook 이식

- `useAgoraLocalMedia.ts`
- `useAgoraParticipants.ts`
- `useAgoraMeeting.ts`

이 순서로 옮기면 각 소유권 경계가 유지된다. 대상 프로젝트가 Jotai를 사용하더라도 Track과 Agora client 같은 mutable SDK 객체는 atom보다 Hook ref에 유지하는 편이 적절하다. 화면에 공유해야 하는 직렬화 가능한 상태만 atom 사용을 검토한다.

### 4단계: UI 이식

- 대상 프로젝트의 공용 Button, IconButton, input, modal을 우선 사용한다.
- 현재 `App.css`를 통째로 복사하기보다 meeting 관련 selector만 대상 스타일 체계로 옮긴다.
- `MeetingPreparationPanel`과 `MeetingStage`를 대상 route/page에 조합한다.

### 5단계: 실제 검증

- 사용자 A가 회의를 생성한다.
- 사용자 B가 초대 코드로 참가한다.
- 양쪽 `localUid`가 다른지 확인한다.
- 양쪽에서 원격 참가자 1명과 상대 영상을 확인한다.
- 마이크 음량에 따라 각 타일 테두리가 강조되는지 확인한다.
- 한 사용자의 퇴장 후 다른 화면의 원격 참가자가 제거되는지 확인한다.
- Token 갱신과 비정상 연결 종료를 확인한다.

## 16. 관련 문서

- `README.md`: 설치, 환경변수, 사용 방법
- `docs/meeting-api-contract.md`: 회사 API Request/Response 전체 계약
- `docs/agora-rtc-contract.md`: Agora SDK 호출과 이벤트 데이터 계약
- `docs/meeting-architecture.md`: 모듈 책임과 RTC lifecycle
- `docs/code-ordering.md`: 선언 순서와 함수 명명 규칙
- `plan.md`: 작업 범위와 승인 기록
- `exploration.md`: 탐색 결과와 기술 확인
- `implementation-log.md`: 구현 내용
- `review-log.md`: Watcher 검토 결과
- `evaluation-log.md`: 장기 개선 제안
- `final-summary.md`: 현재까지의 결과 요약

## 17. Git 인수인계 주의

현재 `main` 브랜치에는 커밋이 하나도 없고 프로젝트 파일 전체가 미추적 상태다. 다른 프로젝트로 가져가기 전에 다음 중 하나를 선택한다.

1. 원본 프로젝트에서 작업 단위별 최초 커밋을 만든 뒤 필요한 커밋을 이식한다.
2. 필요한 파일만 대상 프로젝트로 복사하고 대상 프로젝트에서 새 커밋을 만든다.

원본 프로젝트에서 권장하는 최초 커밋 단위:

```text
chore: initialize React and Vite project
feat: implement Agora video meeting flow
docs: document meeting and RTC contracts
chore: add project agent workflow
```

전체 파일이 미추적이므로 과거 리팩터링 단계를 별도 커밋으로 재현하려면 인위적인 중간 스냅샷이 필요하다. 현재 완성된 파일을 기준으로 기능 단위 커밋을 만드는 편이 안전하다.

## 18. 완료 조건

새 프로젝트에서 다음 조건을 만족하면 인수인계가 완료된 것으로 본다.

- 회사 API Request/Response 타입과 runtime parser가 대상 서버 계약과 일치한다.
- 파싱 후 데이터는 `MeetingWithRtcCredential`과 `meetingAccess`로 사용한다.
- UID 역할이 `localUid`, `remoteUid`, `participantUid`로 구분된다.
- 서로 다른 두 사용자가 같은 Agora 채널에서 상대를 원격 참가자로 확인한다.
- 로컬·원격 미디어 publish/subscribe가 동작한다.
- 퇴장과 unmount에서 카메라·마이크가 해제된다.
- Token 갱신 실패와 연결 종료가 UI 오류 상태로 반영된다.
- 발언자 강조가 로컬과 원격 타일에 적용된다.
- 대상 프로젝트의 test, lint, typecheck, build가 통과한다.
