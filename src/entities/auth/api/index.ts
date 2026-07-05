import axiosInstance from "~/shared/api/axios-instance";
import module from "./auth.api";

export const authApi = module(axiosInstance);
