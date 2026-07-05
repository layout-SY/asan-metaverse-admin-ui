import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import {
  type CreateEventAttendanceDto,
  type GetEventAttendanceListDto,
  type PatchEventAttendanceConfigDto,
  type PatchEventAttendanceDto,
  type UpdateEventAttendanceItemsDto,
  type UploadEventAttendanceConfigImageDto,
} from "./attendance.dto";
import { MOCK_ATTENDANCE_ITEMS } from "./attendance.mock";

const RESOURCE = "/v1/events/attendance";

const eventAttendanceModule = (instance: AxiosInstance) => ({
  createAttendanceEvent: async (payload: CreateEventAttendanceDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },

  getAttendanceEventList: async (params: GetEventAttendanceListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getAttendanceEvent: async (eventId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${eventId}`, customConfig);

    const { data } = resData;
    return data;
  },

  updateAttendanceEvent: async (eventId: number, payload: PatchEventAttendanceDto) => {
    await instance.patch(`${RESOURCE}/${eventId}`, payload, customConfig);
  },

  uploadAttendanceEventConfigImage: async (eventId: number, configKey: string, payload: UploadEventAttendanceConfigImageDto) => {
    await instance.post(`${RESOURCE}/${eventId}/configs/images/${configKey}`, payload, {
      ...customConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  updateAttendanceEventConfigs: async (eventId: number, payload: PatchEventAttendanceConfigDto) => {
    await instance.patch(`${RESOURCE}/${eventId}/configs`, payload, customConfig);
  },

  getAttendanceEventItems: async (eventId: number) => {
    try {
      const resData: any = await instance.get(`${RESOURCE}/${eventId}/items`, customConfig);
      const { data } = resData;
      return data;
    } catch (_e) {
      if (import.meta.env.DEV) return MOCK_ATTENDANCE_ITEMS;
      throw _e;
    }
  },

  updateAttendanceEventItems: async (eventId: number, payload: UpdateEventAttendanceItemsDto) => {
    try {
      await instance.put(`${RESOURCE}/${eventId}/items`, payload, customConfig);
    } catch (_e) {
      if (import.meta.env.DEV) return;
      throw _e;
    }
  },
});

export default eventAttendanceModule;
