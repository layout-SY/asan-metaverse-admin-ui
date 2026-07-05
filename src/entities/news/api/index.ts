import axiosInstance from "~/shared/api/axios-instance";
import module from "./news.api";

export const newsApi = module(axiosInstance);
