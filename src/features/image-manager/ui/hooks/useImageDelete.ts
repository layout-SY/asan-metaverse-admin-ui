import { useCallback } from "react";
import useApi from "~/shared/lib/hooks/use-api";
import { daoApi } from "~/entities/dao/api";

export const useImageDelete = () => {
  const { execute } = useApi();

  const deleteImage = useCallback(
    async (configUrl: string) => {
      await execute(() => daoApi.deleteDaoProposalImage(configUrl));
    },
    [execute],
  );

  return { deleteImage };
};
