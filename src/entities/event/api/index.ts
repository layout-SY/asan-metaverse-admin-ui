import axiosInstance from "~/shared/api/axios-instance";
import attendanceModule from "./attendance/attendance.api";
import rouletteModule from "./roulette/roulette.api";

export const eventAttendanceApi = attendanceModule(axiosInstance);
export const eventRouletteApi = rouletteModule(axiosInstance);
