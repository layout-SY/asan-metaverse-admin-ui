import dashboardIcon from "~/shared/assets/icons/dashboard.icon";
import mapIcon from "~/shared/assets/icons/map.icon";

// const isProduction = import.meta.env.VITE_ENVIRONMENT === "production";

// export const _navigation1 = [
//   ...[{ icon: dashboardIcon, label: "대시보드", path: "/dashboard", sublinks: [] }],
//   ...(isProduction ? [] : [{ icon: mapIcon, label: "실시간 접속 현황", path: "/activity", sublinks: [] }]),
// ];

export const _navigation1 = [
  { icon: dashboardIcon, label: "대시보드", path: "/dashboard", sublinks: [] },
  { icon: mapIcon, label: "실시간 접속 현황", path: "/activity", sublinks: [] },
];
