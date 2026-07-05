import { useCallback } from "react";
import type { UploadApiFunction } from "../types";
import { useImageUpload } from "./useImageUpload";

export interface UseImageSlotsOptions {
  images: string[];
  onChange: (images: string[]) => void;
  uploadApi: UploadApiFunction;
  accept?: string[];
  scope?: string;
}

export interface UseImageSlotsReturn {
  add: (file: File) => Promise<void>;
  remove: (index: number) => Promise<void>;
  isUploading: boolean;
}

export function useImageSlots({ images, onChange, uploadApi, accept, scope }: UseImageSlotsOptions): UseImageSlotsReturn {
  const { upload, isUploading } = useImageUpload({ uploadApi, accept, scope });

  const add = useCallback(
    async (file: File) => {
      const url = await upload(file);
      if (url) onChange([...images, url]);
    },
    [upload, images, onChange],
  );

  const remove = useCallback(
    async (index: number) => {
      onChange(images.filter((_, i) => i !== index));
    },
    [images, onChange],
  );

  return { add, remove, isUploading };
}
