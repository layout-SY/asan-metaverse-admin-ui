import { useCallback, useEffect, useState } from "react";
// import usePubSub from "~/shared/lib/pub-sub";
import { ReasonPrompt } from "./reason-prompt";

interface PromptOptions {
  title: string;
  placeholder: string;
  submitLabel: string;
  cancelLabel: string;
  validation?: { minLength?: number; maxLength?: number };
}

type PendingCallback = ((reason: string) => void) | null;

const _initOptions: PromptOptions = {
  title: "",
  placeholder: "",
  submitLabel: "",
  cancelLabel: "",
};

export const ReasonPromptHost = () => {
  // const { pubsub } = usePubSub();

  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState("");
  const [options, setOptions] = useState<PromptOptions>(_initOptions);
  const [pendingCallback, setPendingCallback] = useState<PendingCallback>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setValue("");
    setPendingCallback(null);
    setOptions(_initOptions);
  }, []);

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim();
    const minLength = options.validation?.minLength ?? 1;
    if (trimmed.length < minLength) return;
    if (pendingCallback) pendingCallback(trimmed);
    handleClose();
  }, [value, options.validation, pendingCallback, handleClose]);

  // useEffect(() => {
  //   const unsubscribe = pubsub.subscribe("open-reason-prompt", ({ callback, ...rest }) => {
  //     setOptions(rest);
  //     setPendingCallback(() => callback);
  //     setValue("");
  //     setIsOpen(true);
  //   });
  //   return () => unsubscribe();
  // }, [pubsub]);

  return (
    <ReasonPrompt
      open={isOpen}
      title={options.title}
      placeholder={options.placeholder}
      submitLabel={options.submitLabel}
      cancelLabel={options.cancelLabel}
      value={value}
      onChange={setValue}
      onSubmit={handleSubmit}
      onClose={handleClose}
      validation={options.validation}
    />
  );
};
