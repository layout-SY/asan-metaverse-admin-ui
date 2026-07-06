import settingsIcon from "~/shared/assets/icons/settings.icon";

export const _navigation4 = [
  {
    icon: settingsIcon,
    label: "_menu_admin_settings",
    path: "/admin-settings",
    sublinks: [
      { label: "_submenu_admin_management", path: "/admin-settings/admins" },
      { label: "_submenu_admin_audit_logs", path: "/admin-settings/audit" },
      { label: "_submenu_admin_policy_management", path: "/admin-settings/policies" },
      { label: "_submenu_admin_maintenance", path: "/admin-settings/maintenance" },
    ],
  },
];
