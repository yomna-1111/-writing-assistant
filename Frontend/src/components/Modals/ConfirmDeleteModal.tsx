import { useState, useCallback } from "react";
import { Modal } from "../shared/Modal";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  title?: string;
  message?: string;
  itemName?: string;
  itemType?: string;
}

/**
 * confirm delete modal component
 * confirmation dialog for delete actions with async support
 * 
 features:
 * - customizable title, message, item name
 * - async delete operation with loading state
 * - prevents close during deletion
 * - error display and recovery (user can retry)
 * - danger button styling
 * - clear confirmation messaging
 * - follows ConfirmDeleteModal.tsx pattern
 *
 * usage:
 * const handleDelete = async () => {
 *   const response = await fetch(`/api/characters/${id}`, { method: 'DELETE' });
 *   if (!response.ok) throw new Error('Delete failed');
 * };
 *
 * <ConfirmDeleteModal
 *   isOpen={showDelete}
 *   onClose={() => setShowDelete(false)}
 *   onConfirm={handleDelete}
 *   itemName={character.name}
 *   itemType="character"
 * />
 */
export const ConfirmDeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete Item",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  itemName,
  itemType = "item",
}: ConfirmDeleteModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // handle confirm delete action
  const handleConfirmDelete = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      await onConfirm();
      // onClose will be called by parent after successful delete
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : `Failed to delete ${itemType}`;
      setError(errorMessage);
      // don't close modal on error, let the user see the error and retry
    } finally {
      setIsLoading(false);
    }
  }, [onConfirm, itemType]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      closeOnOverlayClick={!isLoading}
      closeOnEscape={!isLoading}
      footer={
        <div className="modal__footer-actions">
          <button
            className="btn btn--secondary"
            onClick={onClose}
            disabled={isLoading}
            type="button"
          >
            Cancel
          </button>
          <button
            className="btn btn--primary btn--danger"
            onClick={handleConfirmDelete}
            disabled={isLoading}
            type="button"
          >
            {isLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      }
    >
      <div className="confirm-delete-modal">
        {/* Error Display */}
        {error && (
          <div className="confirm-delete-modal__error" role="alert">
            <span className="confirm-delete-modal__error-icon">⚠️</span>
            <span className="confirm-delete-modal__error-message">{error}</span>
          </div>
        )}

        {/* Confirmation Message */}
        <p className="confirm-delete-modal__message">{message}</p>

        {/* Item Being Deleted */}
        {itemName && (
          <div className="confirm-delete-modal__item">
            <strong className="confirm-delete-modal__item-label">
              {itemType}:
            </strong>
            <strong className="confirm-delete-modal__item-name">
              {itemName}
            </strong>
          </div>
        )}

        {/* Warning */}
        <div className="confirm-delete-modal__warning">
          <p>⚠️ This action cannot be undone.</p>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
