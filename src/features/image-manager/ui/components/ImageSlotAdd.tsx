import "./ImageSlotAdd.css";

import { useRef } from "react";
import type { ChangeEvent } from "react";

import addPhotoAlternativeIcon from "~/shared/assets/icons/add-photo-alternative.icon";

export interface ImageSlotAddProps {
  accept: string[];
  onSelect: (file: File) => void;
  disabled?: boolean;
  label?: string;
}

export function ImageSlotAdd({ accept, onSelect, disabled = false, label }: ImageSlotAddProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onSelect(file);
    // 같은 파일 재선택 허용
    e.target.value = "";
  };

  return (
    <>
      <button type="button" className="image-slot-add" disabled={disabled} onClick={handleClick}>
        {addPhotoAlternativeIcon}
        {label ? <span>{label}</span> : null}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept.join(",")}
        className="image-slot-add__input"
        onChange={handleChange}
      />
    </>
  );
}
