import "./ImageManager.css";

import { ImageSlotAdd } from "./components/ImageSlotAdd";
import { ImageSlotItem } from "./components/ImageSlotItem";
import { useImageSlots } from "./hooks/useImageSlots";
import type { ImageManagerProps } from "./types";

const DEFAULT_MAX_IMAGES = 5;

export function ImageManager({
  images,
  onChange,
  uploadApi,
  maxImages = DEFAULT_MAX_IMAGES,
  isEditing,
  onPreview,
  accept,
  scope,
  className = "",
  disabled = false,
}: ImageManagerProps) {
  const { add, remove, isUploading } = useImageSlots({ images, onChange, uploadApi, accept, scope });

  const rootClassName = ["image-manager", className].filter(Boolean).join(" ");
  const isAddDisabled = disabled || isUploading;
  const canAdd = isEditing && images.length < maxImages;

  return (
    <div className={rootClassName}>
      <div className="image-manager__slots">
        {images.map((imageUrl, index) => (
          <ImageSlotItem
            key={`${imageUrl}-${index}`}
            imageUrl={imageUrl}
            imageAlt={`이미지 ${index + 1}`}
            isEditing={isEditing}
            onPreviewImage={onPreview}
            onRemove={isEditing ? () => remove(index) : undefined}
          />
        ))}
        {canAdd ? <ImageSlotAdd accept={accept ?? ["image/jpeg", "image/png"]} disabled={isAddDisabled} onSelect={add} /> : null}
      </div>
    </div>
  );
}
