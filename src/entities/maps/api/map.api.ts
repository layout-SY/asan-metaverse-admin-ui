import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type GetMapActivityResponseDto } from "./map.dto";

const RESOURCE = "/v1/maps";

const mapModule = (instance: AxiosInstance) => ({
  getMapActivity: async (): Promise<GetMapActivityResponseDto[]> => {
    const resData: any = await instance.get(`${RESOURCE}/activity`, customConfig);

    const { data } = resData;
    return data;
  },
});

export default mapModule;
