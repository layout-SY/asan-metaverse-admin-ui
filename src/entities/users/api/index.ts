import axiosInstance from "~/shared/api/axios-instance";
import module from "./users.api";

export const usersApi = module(axiosInstance);
