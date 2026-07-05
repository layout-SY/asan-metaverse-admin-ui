import axiosInstance from "~/shared/api/axios-instance";
import module from "./maintenance.api";

export const maintenanceApi = module(axiosInstance);
