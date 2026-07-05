import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import {
  type CreateEventRouletteDto,
  type GetEventRouletteListDto,
  type PatchEventRouletteConfigDto,
  type PatchEventRouletteDto,
  type UpdateEventRouletteItemsDto,
  type UploadEventRouletteConfigImageDto,
} from "./roulette.dto";

const RESOURCE = "/v1/events/roulette";

const eventRouletteModule = (instance: AxiosInstance) => ({
  createRouletteEvent: async (payload: CreateEventRouletteDto) => {
    await instance.post(`${RESOURCE}`, payload, customConfig);
  },

  getRouletteEventList: async (params: GetEventRouletteListDto) => {
    const resData: any = await instance.get(`${RESOURCE}`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  getRouletteEvent: async (eventId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${eventId}`, customConfig);

    const { data } = resData;
    return data;
  },

  updateRouletteEvent: async (eventId: number, payload: PatchEventRouletteDto) => {
    await instance.patch(`${RESOURCE}/${eventId}`, payload, customConfig);
  },

  uploadRouletteEventConfigImage: async (eventId: number, configKey: string, payload: UploadEventRouletteConfigImageDto) => {
    await instance.post(`${RESOURCE}/${eventId}/configs/images/${configKey}`, payload, {
      ...customConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  updateRouletteEventConfigs: async (eventId: number, payload: PatchEventRouletteConfigDto) => {
    await instance.patch(`${RESOURCE}/${eventId}/configs`, payload, customConfig);
  },

  getRouletteEventItems: async (eventId: number) => {
    const resData: any = await instance.get(`${RESOURCE}/${eventId}/items`, customConfig);

    const { data } = resData;
    return data;
  },

  updateRouletteEventItems: async (eventId: number, payload: UpdateEventRouletteItemsDto) => {
    await instance.put(`${RESOURCE}/${eventId}/items`, payload, customConfig);
  },
});

export default eventRouletteModule;
