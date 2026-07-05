import axiosInstance from "~/shared/api/axios-instance";
import module from "./dashboard.api";

export const dashboardApi = module(axiosInstance);
