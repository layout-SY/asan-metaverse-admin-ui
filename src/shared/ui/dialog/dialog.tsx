import { useEffect, useRef, useCallback, useState } from "react";

import { useDialogStore, DIALOG_TYPES } from "./dialog.store";

import useLanguage from "~/shared/lib/hooks/use-language";

import Button from "~/shared/ui/button/button";

export const Dialog = () => {
  const { mui } = useLanguage();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const animationEndHandlerRef = useRef<((event: AnimationEvent) => void) | null>(null);

  const isOpen = useDialogStore((state) => state.isOpen);
  const setIsOpen = useDialogStore((state) => state.setIsOpen);
  const dialogType = useDialogStore((state) => state.dialogType);
  const payload = useDialogStore((state) => state.payload);
  const setPayload = useDialogStore((state) => state.setPayload);
  const confirmResolve = useDialogStore((state) => state.confirmResolve);
  const setConfirmResolve = useDialogStore((state) => state.setConfirmResolve);

  const [isClosing, setIsClosing] = useState(false);

  const startClosing = useCallback(
    (confirmed: boolean) => {
      confirmResolve?.(confirmed);
      setConfirmResolve(null);

      if (dialogType === DIALOG_TYPES.ALERT) {
        if (payload && "callback" in payload && typeof payload.callback === "function") {
          payload.callback();
        }
      }

      const dialog = dialogRef.current;
      if (!dialog) return;

      setIsOpen(false);
      setIsClosing(true);

      const handleAnimationEnd = (event: AnimationEvent) => {
        if (event.animationName !== "CustomDialogSlideOutToBottom") return;
        dialog.close();
        dialog.classList.remove("closing");
        dialog.removeEventListener("animationend", handleAnimationEnd);
        setIsClosing(false);
        animationEndHandlerRef.current = null;
      };

      if (animationEndHandlerRef.current) {
        dialog.removeEventListener("animationend", animationEndHandlerRef.current);
      }

      dialog.classList.remove("active");
      dialog.classList.add("closing");
      animationEndHandlerRef.current = handleAnimationEnd;
      dialog.addEventListener("animationend", handleAnimationEnd);
    },
    [confirmResolve, setConfirmResolve, setIsOpen, payload],
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") startClosing(false);
    },
    [startClosing],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !isClosing) {
      if (dialog.open) {
        dialog.close();
      }
      dialog.showModal();
      dialog.classList.remove("closing");
      dialog.classList.add("active");
      window.addEventListener("keyup", handleKeyUp);
    }

    return () => window.removeEventListener("keyup", handleKeyUp);
  }, [isOpen, isClosing, handleKeyUp]);

  useEffect(() => {
    if (!isOpen && !isClosing) {
      setPayload({ header: "", content: null });
    }
  }, [isOpen, isClosing, setPayload]);

  if (!isOpen && !isClosing) return null;

  return (
    <dialog ref={dialogRef} className="custom-dialog" onCancel={(e) => e.preventDefault()}>
      <div className="header">
        <b>{payload?.header}</b>
      </div>
      <div className="content">{payload?.content}</div>
      <div className="footer">
        {dialogType === DIALOG_TYPES.ALERT && (
          <Button type="button" className="primary" onClick={() => startClosing(true)}>
            {mui["_confirm"]}
          </Button>
        )}
        {dialogType === DIALOG_TYPES.CONFIRM && (
          <>
            <Button type="button" className="cancel" onClick={() => startClosing(false)}>
              {mui["_cancel"]}
            </Button>
            <Button type="button" className="primary" onClick={() => startClosing(true)}>
              {mui["_confirm"]}
            </Button>
          </>
        )}
      </div>
    </dialog>
  );
};
