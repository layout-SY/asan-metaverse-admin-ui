import { useCallback, useState } from "react";

import useApi from "~/shared/lib/hooks/use-api";
import useLanguage from "~/shared/lib/hooks/use-language";

import type { UploadApiFunction } from "../types";
import { useDialog } from "~/shared/ui/dialog";
import { SCOPE } from "~/shared/config/enums/common.enum";

export interface UseImageUploadOptions {
  uploadApi: UploadApiFunction;
  accept?: string[];
  scope?: string;
}

export interface UseImageUploadReturn {
  upload: (file: File) => Promise<string | undefined>;
  isUploading: boolean;
}

const DEFAULT_ACCEPT: string[] = ["image/jpeg", "image/png"];

export function useImageUpload({ uploadApi, accept = DEFAULT_ACCEPT, scope = SCOPE.WEB }: UseImageUploadOptions): UseImageUploadReturn {
  const { execute } = useApi();
  const Dialog = useDialog();
  const { mui } = useLanguage();

  const [isUploading, setIsUploading] = useState(false);

  const upload = useCallback(
    async (file: File): Promise<string | undefined> => {
      if (!accept.includes(file.type)) {
        Dialog.alert({ content: <p>{mui["_msg_error_image_file_type_invalid"]}</p> });
        return undefined;
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", scope);

      setIsUploading(true);
      try {
        const url = await execute(() => uploadApi(formData));
        return url;
      } finally {
        setIsUploading(false);
      }
    },
    [accept, scope, uploadApi, execute, Dialog, mui],
  );

  return { upload, isUploading };
}
