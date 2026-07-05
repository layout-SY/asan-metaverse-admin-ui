import "./modal.css";
import "./modal.responsive.css";

import { useCallback, useEffect, useRef, useState } from "react";

interface ModalPropTypes extends React.HTMLAttributes<HTMLDialogElement> {
  open: boolean;
  close: () => void;
  children: React.ReactNode;
}

const CustomModal = ({ open, close, children, ...props }: ModalPropTypes) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const animationEndRef = useRef<() => void | null>(null);

  const [isClosing, setIsClosing] = useState(false);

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
      if (e.target === modalRef.current) {
        close();
      }
    },
    [close],
  );

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const handleAnimationEnd = () => {
      if (isClosing) {
        modal.close();
        setIsClosing(false);
      }
      modal.classList.remove("closing");
      modal.removeEventListener("animationend", handleAnimationEnd);
    };
    animationEndRef.current = handleAnimationEnd;

    if (open) {
      modal.classList.remove("closing");
      modal.classList.add("active");
      modal.showModal();
      modal.addEventListener("keyup", handleKeyUp);
    } else if (!open && modal.open) {
      setIsClosing(true);
      modal.classList.remove("active");
      modal.classList.add("closing");
      modal.addEventListener("animationend", handleAnimationEnd);
    }

    return () => {
      modal.removeEventListener("keyup", handleKeyUp);
      if (animationEndRef.current) {
        modal.removeEventListener("animationend", animationEndRef.current);
      }
    };
  }, [open, isClosing, handleKeyUp]);

  return (
    <dialog
      ref={modalRef}
      {...props}
      className={["custom-modal", props.className].join(" ")}
      onClick={handleClick}
      onCancel={(e) => e.preventDefault()}
      tabIndex={-1}
    >
      {children}
    </dialog>
  );
};

export default CustomModal;
