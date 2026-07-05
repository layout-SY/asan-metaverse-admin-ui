import axiosInstance from "~/shared/api/axios-instance";
import module from "./profile.api";

export const profileApi = module(axiosInstance);
