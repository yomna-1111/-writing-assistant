import React, { useEffect } from "react";
import "../../styles/components/shared/Modal.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  closeOnOverlayClick?: boolean;
}

/**
 * model component
 * accessible modal dialog with overlay and close functionality
 */

export const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      title,
      children,
      size = "md",
      closeOnOverlayClick = true,
    },
    ref,
  ) => {
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      if (isOpen) {
        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";
        return () => {
          document.removeEventListener("keydown", handleEscape);
          document.body.style.overflow = "unset";
        };
      }
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleOverlayClick = (e: React.MouseEvent) => {
      if (closeOnOverlayClick && e.target === e.currentTarget) {
        onClose();
      }
    };

    return (
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal__overlay" onClick={handleOverlayClick} />
        <div
          ref={ref}
          className={`modal__content modal__content--${size}`}
          role="document"
        >
          {title && (
            <div className="modal__header">
              <h2 className="modal__title">{title}</h2>
              <button
                className="modal__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
          )}
          <div className="modal__body">{children}</div>
        </div>
      </div>
    );
  },
);

Modal.displayName = "Modal";
