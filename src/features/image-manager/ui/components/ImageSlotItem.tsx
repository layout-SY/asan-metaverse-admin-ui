import "./ImageSlotItem.css";

import type { KeyboardEvent, MouseEvent } from "react";

import closeIcon from "~/shared/assets/icons/close.icon";
import uploadIcon from "~/shared/assets/icons/upload.icon";

export interface ImageSlotItemProps {
  imageUrl: string;
  imageAlt: string;
  isEditing: boolean;
  onPreviewImage: (imageUrl: string) => void;
  onRemove?: () => void;
  className?: string;
  size?: "default" | "compact";
  onEditingPrimaryClick?: () => void;
  showUploadOverlay?: boolean;
  editingAriaLabel?: string;
}

export function ImageSlotItem(props: ImageSlotItemProps) {
  const {
    imageUrl,
    imageAlt,
    isEditing,
    onPreviewImage,
    onRemove,
    className = "",
    size = "default",
    onEditingPrimaryClick,
    showUploadOverlay = false,
    editingAriaLabel,
  } = props;

  const rootClass = ["image-slot-item", size === "compact" ? "image-slot-item--compact" : "", className].filter(Boolean).join(" ");

  const handleEditingActivate = () => {
    if (onEditingPrimaryClick) {
      onEditingPrimaryClick();
      return;
    }
    onPreviewImage(imageUrl);
  };

  if (isEditing) {
    const imageBlock = showUploadOverlay ? (
      <span className="image-slot-item__media">
        <img src={imageUrl} alt={imageAlt} />
        <span className="image-slot-item__upload-overlay" aria-hidden>
          {uploadIcon}
        </span>
      </span>
    ) : (
      <img src={imageUrl} alt={imageAlt} />
    );

    return (
      <div
        className={rootClass}
        role="button"
        tabIndex={0}
        aria-label={editingAriaLabel}
        onClick={handleEditingActivate}
        onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleEditingActivate();
          }
        }}
      >
        {onRemove ? (
          <button
            type="button"
            className="image-slot-item__remove"
            onClick={(e: MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            {closeIcon}
          </button>
        ) : null}
        {imageBlock}
      </div>
    );
  }

  return (
    <button type="button" className={rootClass} onClick={() => onPreviewImage(imageUrl)}>
      <img src={imageUrl} alt={imageAlt} />
    </button>
  );
}
