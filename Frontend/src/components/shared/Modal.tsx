import React, { useEffect } from "react";
import "../../styles/components/shared/Modal.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

/**
 * modal component
 * accessible modal dialog with overlay and close functionality
 * supports keyboard navigation (Escape to close)
 * prevents body scroll when modal is open
 */
export const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      title,
      children,
      footer,
      size = "md",
      closeOnOverlayClick = true,
      closeOnEscape = true,
    },
    ref,
  ) => {
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (closeOnEscape && e.key === "Escape") {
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
    }, [isOpen, onClose, closeOnEscape]);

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
          {footer && <div className="modal__footer">{footer}</div>}
        </div>
      </div>
    );
  },
);

Modal.displayName = "Modal";

export default Modal;
