import dashboardIcon from "~/shared/assets/icons/dashboard.icon";
import mapIcon from "~/shared/assets/icons/map.icon";

// const isProduction = import.meta.env.VITE_ENVIRONMENT === "production";

// export const _navigation1 = [
//   ...[{ icon: dashboardIcon, label: "_menu_dashboard", path: "/dashboard", sublinks: [] }],
//   ...(isProduction ? [] : [{ icon: mapIcon, label: "_menu_activity", path: "/activity", sublinks: [] }]),
// ];

export const _navigation1 = [
  { icon: dashboardIcon, label: "_menu_dashboard", path: "/dashboard", sublinks: [] },
  { icon: mapIcon, label: "_menu_activity", path: "/activity", sublinks: [] },
];
