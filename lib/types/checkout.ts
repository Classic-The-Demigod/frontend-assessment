// lib/types/checkout.ts
export interface Wallet {
  id: string;
  name: string;
  icon: string;
}

export interface Currency {
  id: string;
  name: string;
  symbol: string;
  icon: string;
}

export interface Bank {
  id: string;
  name: string;
  code: string;
}

export interface CheckoutState {
  transaction: {
    payAmount: string;
    payCurrency: string;
    receiveAmount: string;
    receiveCurrency: string;
    payFromWallet: string;
    payToWallet: string;
  } | null;
  recipient: {
    bank: string;
    accountNumber: string;
    accountName: string;
  } | null;
}

