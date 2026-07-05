import axiosInstance from "~/shared/api/axios-instance";
import module from "./dao.api";

export const daoApi = module(axiosInstance);
