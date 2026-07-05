import { type AxiosInstance, type AxiosResponse } from "axios";
import { customConfig } from "~/shared/api/axios.interface";
import { type CloseDaoVoiceRoomResponseDto, type GetDaoVoiceRoomsQueryDto, type GetDaoVoiceRoomsResponseDto } from "./voice-room.dto";

const RESOURCE = "/v1/dao";

export const createDaoVoiceRoomApi = (instance: AxiosInstance) => ({
  getDaoVoiceRooms: async (params: GetDaoVoiceRoomsQueryDto) => {
    const resData: AxiosResponse<GetDaoVoiceRoomsResponseDto> = await instance.get(`${RESOURCE}/voice-rooms`, { params, ...customConfig });

    const { data } = resData;
    return data;
  },

  closeDaoVoiceRoom: async (roomId: number) => {
    const resData: AxiosResponse<CloseDaoVoiceRoomResponseDto> = await instance.post(`${RESOURCE}/voice-rooms/${roomId}/close`, { ...customConfig });

    const { data } = resData;
    return data;
  },
});
