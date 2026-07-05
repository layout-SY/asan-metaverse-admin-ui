import axiosInstance from "~/shared/api/axios-instance";
import module from "./admin-settings.api";

export const adminSettingsApi = module(axiosInstance);
