import axiosInstance from "~/shared/api/axios-instance";
import module from "./inquiry.api";

export const inquiryApi = module(axiosInstance);
