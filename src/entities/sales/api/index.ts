import axiosInstance from "~/shared/api/axios-instance";
import module from "./sales.api";

export const salesApi = module(axiosInstance);
