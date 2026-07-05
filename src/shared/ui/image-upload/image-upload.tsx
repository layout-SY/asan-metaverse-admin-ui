import "./image-upload.css";

import { useEffect, useRef, useState } from "react";

import useLanguage from "~/shared/lib/hooks/use-language";

import { useDialog } from "~/shared/ui/dialog";

import uploadIcon from "~/shared/assets/icons/upload.icon";

import Popup from "../popup";
import usePubSub from "~/shared/lib/pub-sub";
import type { PubSubEvents } from "~/shared/lib/pub-sub/events";

const ImageUploadPopup = () => {
  const Dialog = useDialog();
  const { mui } = useLanguage();
  const { pubsub } = usePubSub();

  const imageUploadInputRef = useRef<HTMLInputElement | null>(null);

  const [callback, setCallback] = useState<((file: File) => void) | null>(null);
  const [instructions, setInstructions] = useState<string[] | null>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const _handleOpen = (event: PubSubEvents["open-image-upload-popup"]) => {
    const { instructions, callback } = event;

    setCallback(() => callback);
    setInstructions(instructions);
    setIsOpen(true);
  };

  const _handleClose = () => {
    setCallback(null);
    setInstructions(null);
    setIsOpen(false);
  };

  useEffect(() => {
    const unsubscribeOpen = pubsub.subscribe("open-image-upload-popup", _handleOpen);
    const unsubscribeClose = pubsub.subscribe("close-image-upload-popup", _handleClose);
    return () => {
      unsubscribeOpen();
      unsubscribeClose();
    };
  }, []);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) {
      e.target.value = "";
      return;
    }

    const file = e.target.files[0];
    if (!file) {
      e.target.value = "";
      return;
    }

    if (!["image/jpg", "image/jpeg", "image/png"].includes(file.type)) {
      e.target.value = "";
      Dialog.alert({ content: <p>{mui["_msg_error_image_file_type_invalid"]}</p> });
      return;
    }

    await callback?.(file);
    e.target.value = "";
  };

  return (
    <Popup open={isOpen} close={_handleClose}>
      <input type="file" style={{ display: "none" }} ref={imageUploadInputRef} accept="image/jpg, image/jpeg, image/png" onChange={(e) => handleFile(e)} />

      <div id="image-upload-popup" className="custom-popup-content">
        <h1>{mui["_image_upload"]}</h1>

        <hr />

        <div className="image-upload-content">
          <button type="button" className="primary" onClick={() => imageUploadInputRef.current?.click()}>
            {uploadIcon}
          </button>
          {instructions && (
            <ul>
              {instructions.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Popup>
  );
};

export default ImageUploadPopup;
