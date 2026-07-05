import { type AxiosInstance } from "axios";
import { customConfig } from "~/shared/api/axios.interface";

import { type GetSynthoriaConfigListResponseDto, type UpdateSynthoriaConfigsDto } from "./maintenance.dto";

// Override this via VITE_SYNTHORIA_CONFIG_RESOURCE when the backend resource path differs by environment.
const RESOURCE = import.meta.env.VITE_SYNTHORIA_CONFIG_RESOURCE || "/v1/maintenance";

const maintenanceModule = (instance: AxiosInstance) => ({
  getSynthoriaConfigs: async (): Promise<GetSynthoriaConfigListResponseDto> => {
    const resData: any = await instance.get(`${RESOURCE}`, { ...customConfig });

    const { data } = resData;
    return data;
  },

  updateSynthoriaConfigs: async (payload: UpdateSynthoriaConfigsDto) => {
    for (const item of payload.configs) {
      await instance.patch(
        `${RESOURCE}`,
        {
          key: item.configKey,
          value: String(item.configValue ?? ""),
        },
        customConfig,
      );
    }
  },
});

export default maintenanceModule;
