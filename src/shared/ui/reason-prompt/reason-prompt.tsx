import "./reason-prompt.css";

import CustomModal from "../modal";

interface ReasonPromptProps {
  open: boolean;
  title: string;
  placeholder: string;
  submitLabel: string;
  cancelLabel: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
  validation?: { minLength?: number; maxLength?: number };
}

export const ReasonPrompt = ({
  open,
  title,
  placeholder,
  submitLabel,
  cancelLabel,
  value,
  onChange,
  onSubmit,
  onClose,
  validation,
}: ReasonPromptProps) => {
  const minLength = validation?.minLength ?? 1;
  const maxLength = validation?.maxLength;
  const isSubmitDisabled = value.trim().length < minLength;

  return (
    <CustomModal className="reason-prompt-dialog" open={open} close={onClose}>
      <div className="reason-prompt">
        <div className="reason-prompt__header">
          <h3 className="reason-prompt__title">{title}</h3>
          <button type="button" className="reason-prompt__close" onClick={onClose} aria-label={cancelLabel}>
            ✕
          </button>
        </div>

        <div className="reason-prompt__body">
          <textarea
            className="reason-prompt__textarea"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={5}
            maxLength={maxLength}
          />
        </div>

        <div className="reason-prompt__actions">
          <button type="button" className="reason-prompt__btn reason-prompt__btn--cancel" onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className="reason-prompt__btn reason-prompt__btn--submit"
            onClick={onSubmit}
            disabled={isSubmitDisabled}
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </CustomModal>
  );
};
