"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckoutState } from "@/lib/types/checkout";
import {
  TransactionFormData,
  RecipientDetailsData,
} from "@/lib/validations/checkout";

interface CheckoutContextType {
  checkoutState: CheckoutState;
  setTransactionData: (data: TransactionFormData) => void;
  setRecipientData: (data: RecipientDetailsData) => void;
  clearCheckoutState: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(
  undefined
);

const initialState: CheckoutState = {
  transaction: null,
  recipient: null,
};

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [checkoutState, setCheckoutState] =
    useState<CheckoutState>(initialState);

  const setTransactionData = useCallback((data: TransactionFormData) => {
    setCheckoutState((prev) => ({
      ...prev,
      transaction: data,
    }));
  }, []);

  const setRecipientData = useCallback((data: RecipientDetailsData) => {
    setCheckoutState((prev) => ({
      ...prev,
      recipient: data,
    }));
  }, []);

  const clearCheckoutState = useCallback(() => {
    setCheckoutState(initialState);
  }, []);

  return (
    <CheckoutContext.Provider
      value={{
        checkoutState,
        setTransactionData,
        setRecipientData,
        clearCheckoutState,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
}
