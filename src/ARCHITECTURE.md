# FSD 아키텍처 계약 (synthoria-admin-ui)

## 레이어 (상위 → 하위, import 단방향)

```
app → pages → widgets → features → entities → shared
```

- 각 레이어는 **자기보다 하위 레이어만** import 한다.
- 같은 레이어의 슬라이스끼리 **직접 import 금지**. 반드시 슬라이스 public API(`index.ts`)로만 접근한다.
- `shared`는 **어떤 도메인도 알지 못한다** (도메인 타입/enum 참조 금지).

## 레이어 책임

| 레이어 | 책임 | 예 |
| --- | --- | --- |
| `app` | 초기화·프로바이더·라우터·전역 스타일·조립(composition root) | RouterProvider, api 레지스트리 |
| `pages` | 라우트 단위 화면 조립 | `/users`, `/dashboard` |
| `widgets` | 독립 UI 블록 | app-header, side-navigation |
| `features` | 사용자 상호작용/유스케이스 | auth, select-users, image-manager |
| `entities` | 비즈니스 엔티티(api/model/ui) | user, dao, item, faq ... |
| `shared` | 도메인-무지 하위 인프라 | api client, ui kit, lib hooks |

## 슬라이스 세그먼트 표준

```
entities/<domain>/
├── api/     # *.api.ts, *.dto.ts
├── model/   # store, enum, 도메인 타입
├── ui/      # badge/card 등 표현 컴포넌트
└── index.ts # public API
```

## 별칭

- `~/*` → `src/*` 유지. import는 항상 레이어 경로부터 시작한다. (`~/shared/...`, `~/entities/...`)

## 결합 해소 결과

- **api registry**: 전역 `~/apis` 집계 제거. 각 entity가 `~/entities/<d>/api` public singleton(`usersApi`, `daoApi`…) 노출. `useApi`는 도메인-무지 순수 실행기(`execute`/`isLoading`)로 전환. → shared→app 결합 제거.
- **pub-sub**: `shared/lib/pub-sub`의 `PubSubEvents`를 `interface`로 전환하고 도메인-무지 이벤트만 유지. 도메인 타입이 필요한 이벤트는 각 레이어에서 **선언 병합**으로 확장:
  - `features/calendar-picker/ui/pub-sub.events.ts` (CalendarBehaviors)
  - `entities/dao/model/pub-sub.events.ts` (DaoDiscussionStatus)
- **shared 순수성**: shared 내 상위 레이어 참조 0 (table domain rows → entities, admin-role.util → admin-settings, date.util 로컬 타입화).

## 미해결/후속

- **cross-entity 타입 참조 2건** (type-only, @x 승격 후보):
  - `entities/profile/api/profile.dto.ts` → `admin-settings`의 `ADMIN_ROLE_TYPE_CODES`
  - `entities/usage/api/usage.dto.ts` → `sales`의 `TRANSACTION_*`
  - 권장: 교차 도메인 어휘이므로 해당 enum을 `shared/config/enums`로 승격.
- **app 라우터 배선**: `pages/`가 아직 비어 있어 `App.tsx`는 Vite 템플릿 잔존. 페이지 생성 시 `app/router`(private-route/role-based-route 준비됨) + RouterProvider 배선.
- **entity public API**: 슬라이스 루트 `index.ts`(`api`/`model`/`ui` 통합 배럴)는 소비 페이지 생성 시 정비.
- **nft 주석 정리**: users/dao에 `[nft-removed]` 주석 다수. 확정되면 제거.
- **tsconfig**: `erasableSyntaxOnly` 활성으로 `enum`·파라미터 프로퍼티 선재 에러(16건). 정책 유지/완화 결정 필요.
- **reference SKILL 문서**: 상태관리 표기 `jotai` → 실제 `zustand`로 정정 필요.
- **ESLint FSD 경계 강제**: `eslint-plugin-boundaries` 등 도입 여부 결정.
