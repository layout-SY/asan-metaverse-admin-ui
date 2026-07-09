import { useCallback, useState } from "react";

import useApi from "~/shared/lib/hooks/use-api";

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

  const [isUploading, setIsUploading] = useState(false);

  const upload = useCallback(
    async (file: File): Promise<string | undefined> => {
      if (!accept.includes(file.type)) {
        Dialog.alert({ content: <p>{"이미지 첨부는 JPG, PNG만 가능합니다."}</p> });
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
    [accept, scope, uploadApi, execute, Dialog],
  );

  return { upload, isUploading };
}
