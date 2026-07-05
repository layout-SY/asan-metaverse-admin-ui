import { create } from "zustand";
import type { ReactNode } from "react";

export interface AlertProps {
  header?: string;
  content: ReactNode;
  callback?: () => void;
}

export interface ConfirmProps {
  header?: string;
  content: ReactNode;
}

export enum DIALOG_TYPES {
  ALERT,
  CONFIRM,
}

type ConfirmResolver = ((value: boolean) => void) | null;
type ConfirmResolverAction = ConfirmResolver | ((prev: ConfirmResolver) => ConfirmResolver);

type DialogState = {
  isOpen: boolean;
  dialogType: DIALOG_TYPES | null;
  payload: AlertProps | ConfirmProps | null;
  confirmResolve: ConfirmResolver;
  setIsOpen: (isOpen: boolean) => void;
  setDialogType: (dialogType: DIALOG_TYPES | null) => void;
  setPayload: (payload: AlertProps | ConfirmProps | null) => void;
  // 함수를 "값"으로 저장해야 해서, useState 관용구처럼 updater 형태(`() => fn`)도 받아들인다.
  setConfirmResolve: (confirmResolve: ConfirmResolverAction) => void;
};

export const useDialogStore = create<DialogState>((set) => ({
  isOpen: false,
  dialogType: DIALOG_TYPES.ALERT,
  payload: null,
  confirmResolve: null,
  setIsOpen: (isOpen) => set({ isOpen }),
  setDialogType: (dialogType) => set({ dialogType }),
  setPayload: (payload) => set({ payload }),
  setConfirmResolve: (confirmResolve) =>
    set((state) => ({
      confirmResolve:
        typeof confirmResolve === "function" ? (confirmResolve as (prev: ConfirmResolver) => ConfirmResolver)(state.confirmResolve) : confirmResolve,
    })),
}));
