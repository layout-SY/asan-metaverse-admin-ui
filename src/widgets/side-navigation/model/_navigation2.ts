import brickIcon from "~/shared/assets/icons/brick.icon";
// import chargerIcon from "~/shared/assets/icons/charger.icon";
import eventIcon from "~/shared/assets/icons/event.icon";
import forumIcon from "~/shared/assets/icons/forum.icon";
import historyIcon from "~/shared/assets/icons/history.icon";
// [ecommerce-removed] import localShippingIcon from "~/shared/assets/icons/local-shipping.icon";
import personIcon from "~/shared/assets/icons/person.icon";
import receiptIcon from "~/shared/assets/icons/receipt.icon";
import shoppingCartIcon from "~/shared/assets/icons/shopping-cart.icon";
import daoIcon from "~/shared/assets/icons/search.icon";

const isProduction = import.meta.env.VITE_ENVIRONMENT === "production";

export const _navigation2 = [
  {
    icon: personIcon,
    label: "회원 관리",
    path: "/manage/users",
    sublinks: [
      { label: "회원 기기 현황", path: "/manage/users/device-logs" },
      { label: "회원 통계", path: "/manage/users/statistics" },
      { label: "DAO 사용자", path: "/manage/users/dao" },
    ],
  },
  {
    icon: historyIcon,
    label: "이용 내역 관리",
    path: "/manage/usage",
    sublinks: [
      { label: "통화", path: "/manage/usage/calls" },
      { label: "아이템", path: "/manage/usage/item" },
      { label: "Soria", path: "/manage/usage/soria" },
      // { label: "Soria Plus", path: "/manage/usage/soria-plus" },
    ],
  },
  {
    icon: daoIcon,
    label: "DAO 관리",
    path: "/dao/dashboard",
    sublinks: [
      { label: "DAO 대시보드", path: "/dao/dashboard" },
      { label: "제안 관리", path: "/dao/proposal/manage" },
      { label: "제안 심사", path: "/dao/proposal/audit" },
      { label: "토론 게시판 관리", path: "/dao/discussion-board/management" },
      { label: "로그 내역", path: "/dao/logs/history" },
      { label: "Pass 관리 ", path: "/dao/pass/management" },
      { label: "Pass 횟수 관리", path: "/dao/pass/count/management" },
      // { label: "Pass 보상 관리", path: "/dao/pass/reward/management" },
      { label: "보상 퀘스트 관리", path: "/dao/quest-reward/management" },
    ],
  },
  // {
  //   icon: chargerIcon,
  //   label: "화폐 변동 관리",
  //   path: "/manage/currency-change",
  //   sublinks: [
  //     { label: "화폐 변동 내역", path: "/manage/currency-change/history" },
  //     { label: "관리자 화폐 변동 내역", path: "/manage/currency-change/admin-history" },
  //   ],
  // },
  {
    icon: receiptIcon,
    label: "매출 관리",
    path: "/manage/sales",
    sublinks: [
      { label: "매출 통계", path: "/manage/sales/statistics" },
      // { label: "Soria", path: "/manage/sales/soria" },
      // { label: "아이템", path: "/manage/sales/item" },
      // { label: "Soria Plus", path: "/manage/sales/soria-plus" },
      // { label: "화폐 보유 현황", path: "/manage/sales/currency" },
    ],
  },
  {
    icon: shoppingCartIcon,
    label: "아이템 관리",
    path: "/manage/items",
    sublinks: [
      { label: "아이템 카테고리 관리", path: "/manage/items/category" },
      //
    ],
  },
  {
    icon: brickIcon,
    label: "콘텐츠 관리",
    path: "/manage/content",
    sublinks: [
      ...(isProduction ? [] : [{ label: "통화 설정", path: "/manage/content/calls" }]),
      // [videos-removed] { label: "비디오", path: "/manage/content/videos" },
      // [videos-removed] { label: "비디오 플레이리스트", path: "/manage/content/videos/playlist" },
    ],
  },
  ...(!isProduction
    ? [
        {
          icon: eventIcon,
          label: "이벤트 관리",
          path: "/manage/events",
          sublinks: [
            { label: "출석 체크", path: "/manage/events/attendance" },
            { label: "룰렛", path: "/manage/events/roulette" },
            //
          ],
        },
      ]
    : []),
  {
    icon: forumIcon,
    label: "운영 관리",
    path: "/manage/operations",
    sublinks: [
      { label: "뉴스", path: "/manage/operations/news" },
      { label: "FAQ", path: "/manage/operations/faq" },
      { label: "1:1 문의", path: "/manage/operations/inquiries" },
      // { label: "_submenu_event_reward_history", path: "/manage/operations/event-reward-history" },
    ],
  },
  // [ecommerce-removed] ecommerce 메뉴 블록 제거
];
