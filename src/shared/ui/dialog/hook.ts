import { useCallback, useMemo } from "react";
import { type AlertProps, type ConfirmProps, DIALOG_TYPES, useDialogStore } from "./dialog.store";

export const useDialog = () => {
  const setIsOpen = useDialogStore((state) => state.setIsOpen);
  const setDialogType = useDialogStore((state) => state.setDialogType);
  const setPayload = useDialogStore((state) => state.setPayload);
  const setConfirmResolve = useDialogStore((state) => state.setConfirmResolve);

  const alert = useCallback(
    (payload: AlertProps) => {
      setPayload({ ...payload, header: payload.header ?? "Alert" });
      setDialogType(DIALOG_TYPES.ALERT);
      setIsOpen(true);
    },
    [setPayload, setDialogType, setIsOpen],
  );

  const confirm = useCallback(
    (payload: ConfirmProps): Promise<boolean> =>
      new Promise((resolve) => {
        setPayload({ ...payload, header: payload.header ?? "Confirm" });
        setDialogType(DIALOG_TYPES.CONFIRM);
        setConfirmResolve(() => resolve);
        setIsOpen(true);
      }),
    [setPayload, setDialogType, setConfirmResolve, setIsOpen],
  );

  return useMemo(() => ({ alert, confirm }), [alert, confirm]);
};
