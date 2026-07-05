import "./side-modal.css";
import "./side-modal.responsive.css";

import { useCallback, useEffect, useRef, useState } from "react";
import dragIndicatorIcon from "./drag-indicator.icon";

interface ModalPropTypes extends React.HTMLAttributes<HTMLDialogElement> {
  open: boolean;
  close: () => void;
  children: React.ReactNode;
}

const SideModal = ({ open, close, children, ...props }: ModalPropTypes) => {
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const animationEndRef = useRef<() => void | null>(null);

  const draggingRef = useRef(false);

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

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const handle = modal.querySelector(".modal-resizer") as HTMLElement;
    if (!handle) return;

    let startX = 0;
    let startWidth = 0;

    const onMouseMove = (e: MouseEvent | TouchEvent) => {
      if (window.innerWidth < 720) return;

      e.preventDefault();
      e.stopPropagation();

      draggingRef.current = true;

      const clientX = (e instanceof TouchEvent ? e.touches[0] : e).clientX;
      const dx = startX - clientX;
      modal.style.width = `${startWidth + dx}px`;
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("touchmove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("touchend", onMouseUp);

      setTimeout(() => {
        draggingRef.current = false;
      }, 0);
    };

    const onMouseDown = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const clientX = (e instanceof TouchEvent ? e.touches[0] : e).clientX;
      startX = clientX;
      startWidth = modal.offsetWidth;

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("touchmove", onMouseMove, { passive: false });
      document.addEventListener("mouseup", onMouseUp);
      document.addEventListener("touchend", onMouseUp);
    };

    handle.addEventListener("mousedown", onMouseDown);
    handle.addEventListener("touchstart", onMouseDown);

    return () => {
      handle.removeEventListener("mousedown", onMouseDown);
      handle.removeEventListener("touchstart", onMouseDown);
    };
  }, []);

  return (
    <dialog ref={modalRef} {...props} className="modal" onClick={handleClick} onCancel={(e) => e.preventDefault()} tabIndex={-1}>
      <button type="button" className="modal-resizer">
        {dragIndicatorIcon}
      </button>
      <div className="modal-content">{children}</div>
    </dialog>
  );
};

export default SideModal;
