import settingsIcon from "~/shared/assets/icons/settings.icon";

export const _navigation4 = [
  {
    icon: settingsIcon,
    label: "관리자 설정",
    path: "/admin-settings",
    sublinks: [
      { label: "관리자 관리", path: "/admin-settings/admins" },
      { label: "관리자 활동 내역", path: "/admin-settings/audit" },
      { label: "관리자 권한 관리", path: "/admin-settings/policies" },
      { label: "점검 기능", path: "/admin-settings/maintenance" },
    ],
  },
];
