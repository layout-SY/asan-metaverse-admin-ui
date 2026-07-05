import { useCallback, useEffect, useRef, useState } from "react";

interface PopupPropTypes extends React.HTMLAttributes<HTMLDialogElement> {
  open: boolean;
  close: () => void;
  children: React.ReactNode;
}

const Popup = ({ open, close, children, ...props }: PopupPropTypes) => {
  const popupRef = useRef<HTMLDialogElement | null>(null);
  const animationEndRef = useRef<() => void | null>(null);

  const [isClosing, setIsClosing] = useState<boolean>(false);

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    },
    [close],
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDialogElement>) => {
      if (e.target === popupRef.current) {
        close();
      }
    },
    [close],
  );

  useEffect(() => {
    const popup = popupRef.current;
    if (!popup) return;

    const handleAnimationEnd = () => {
      if (isClosing) {
        popup.close();
        setIsClosing(false);
      }
      popup.classList.remove("closing");
      popup.removeEventListener("animationend", handleAnimationEnd);
    };
    animationEndRef.current = handleAnimationEnd;

    if (open) {
      popup.classList.remove("closing");
      popup.classList.add("active");
      popup.showModal();
      popup.addEventListener("keyup", handleKeyUp);
    } else if (!open && popup.open) {
      setIsClosing(true);
      popup.classList.remove("active");
      popup.classList.add("closing");
      popup.addEventListener("animationend", handleAnimationEnd);
    }

    return () => {
      popup.removeEventListener("keyup", handleKeyUp);
      if (animationEndRef.current) {
        popup.removeEventListener("animationend", animationEndRef.current);
      }
    };
  }, [open, isClosing, handleKeyUp]);

  return (
    <dialog
      ref={popupRef}
      {...props}
      className={["custom-popup", props.className].join(" ")}
      onClick={handleClick}
      onCancel={(e) => e.preventDefault()}
      tabIndex={-1}
    >
      {children}
    </dialog>
  );
};

export default Popup;
