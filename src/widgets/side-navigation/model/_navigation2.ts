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
    label: "_menu_user_management",
    path: "/manage/users",
    sublinks: [
      { label: "_submenu_users_device_logs", path: "/manage/users/device-logs" },
      { label: "_submenu_user_statistics", path: "/manage/users/statistics" },
      { label: "_submenu_user_dao", path: "/manage/users/dao" },
    ],
  },
  {
    icon: historyIcon,
    label: "_menu_usage_history_management",
    path: "/manage/usage",
    sublinks: [
      { label: "_submenu_call_history_management", path: "/manage/usage/calls" },
      { label: "_item", path: "/manage/usage/item" },
      { label: "_soria", path: "/manage/usage/soria" },
      // { label: "_soria_plus", path: "/manage/usage/soria-plus" },
    ],
  },
  {
    icon: daoIcon,
    label: "_menu_dao_management",
    path: "/dao/dashboard",
    sublinks: [
      { label: "_submenu_dao_dashboard", path: "/dao/dashboard" },
      { label: "_submenu_dao_proposal_manage", path: "/dao/proposal/manage" },
      { label: "_submenu_dao_proposal_audit", path: "/dao/proposal/audit" },
      { label: "_submenu_dao_discussion_board_management", path: "/dao/discussion-board/management" },
      { label: "_submenu_dao_logs_history_management", path: "/dao/logs/history" },
      { label: "_submenu_dao_pass_management", path: "/dao/pass/management" },
      { label: "_submenu_dao_pass_count_management", path: "/dao/pass/count/management" },
      // { label: "_submenu_dao_pass_reward_management", path: "/dao/pass/reward/management" },
      { label: "_submenu_dao_quest_reward_management", path: "/dao/quest-reward/management" },
    ],
  },
  // {
  //   icon: chargerIcon,
  //   label: "_menu_currency_change_management",
  //   path: "/manage/currency-change",
  //   sublinks: [
  //     { label: "_submenu_currency_change_history", path: "/manage/currency-change/history" },
  //     { label: "_submenu_currency_change_admin_history", path: "/manage/currency-change/admin-history" },
  //   ],
  // },
  {
    icon: receiptIcon,
    label: "_menu_sales_management",
    path: "/manage/sales",
    sublinks: [
      { label: "_submenu_sales_statistics", path: "/manage/sales/statistics" },
      // { label: "_soria", path: "/manage/sales/soria" },
      // { label: "_item", path: "/manage/sales/item" },
      // { label: "_soria_plus", path: "/manage/sales/soria-plus" },
      // { label: "_submenu_currency_status", path: "/manage/sales/currency" },
    ],
  },
  {
    icon: shoppingCartIcon,
    label: "_menu_item_management",
    path: "/manage/items",
    sublinks: [
      { label: "_submenu_item_category_management", path: "/manage/items/category" },
      //
    ],
  },
  {
    icon: brickIcon,
    label: "_menu_content_management",
    path: "/manage/content",
    sublinks: [
      ...(isProduction ? [] : [{ label: "_submenu_content_call_settings", path: "/manage/content/calls" }]),
      // [videos-removed] { label: "_submenu_content_video_management", path: "/manage/content/videos" },
      // [videos-removed] { label: "_submenu_content_video_playlist_management", path: "/manage/content/videos/playlist" },
    ],
  },
  ...(!isProduction
    ? [
        {
          icon: eventIcon,
          label: "_menu_event_management",
          path: "/manage/events",
          sublinks: [
            { label: "_submenu_event_attendance_management", path: "/manage/events/attendance" },
            { label: "_submenu_event_roulette_management", path: "/manage/events/roulette" },
            //
          ],
        },
      ]
    : []),
  {
    icon: forumIcon,
    label: "_menu_operation_management",
    path: "/manage/operations",
    sublinks: [
      { label: "_submenu_news", path: "/manage/operations/news" },
      { label: "_submenu_faq", path: "/manage/operations/faq" },
      { label: "_submenu_inquiries", path: "/manage/operations/inquiries" },
      // { label: "_submenu_event_reward_history", path: "/manage/operations/event-reward-history" },
    ],
  },
  // [ecommerce-removed] ecommerce 메뉴 블록 제거
];
