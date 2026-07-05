import "./image-modal.css";

import { useEffect, useRef, useState } from "react";

import closeIcon from "~/shared/assets/icons/close.icon";
import usePubSub from "~/shared/lib/pub-sub";

const ImageModal = () => {
  const { pubsub } = usePubSub();

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    imageUrl ? dialog.showModal() : dialog.close();
  }, [imageUrl]);

  const _handleOpen = (imageUrl: string) => {
    setImageUrl(imageUrl);
  };

  useEffect(() => {
    const unsubscribe = pubsub.subscribe("open-image", _handleOpen);
    return () => {
      unsubscribe();
    };
  }, []);

  const _handleClose = () => {
    setImageUrl(null);
  };

  return (
    imageUrl && (
      <dialog ref={dialogRef} className="image-modal" onCancel={_handleClose} onClick={_handleClose}>
        <button type="button" onClick={_handleClose}>
          {closeIcon}
        </button>
        <img
          src={imageUrl!}
          alt="preview"
          onClick={(e: React.MouseEvent<HTMLDivElement>) => {
            e.stopPropagation();
          }}
        />
      </dialog>
    )
  );
};

export default ImageModal;
