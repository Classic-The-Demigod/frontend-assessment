// lib/validations/checkout.ts
import { z } from "zod";

export const transactionFormSchema = z.object({
  payAmount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be greater than 0",
    }),
  payCurrency: z.string().min(1, "Please select a currency"),
  receiveAmount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be greater than 0",
    }),
  receiveCurrency: z.string().min(1, "Please select a currency"),
  payFromWallet: z.string().min(1, "Please select a wallet"),
  payToWallet: z.string().min(1, "Please select a wallet"),
});

export const recipientDetailsSchema = z.object({
  bank: z.string().min(1, "Please select a bank"),
  accountNumber: z
    .string()
    .min(10, "Account number must be at least 10 digits")
    .max(10, "Account number must be 10 digits")
    .regex(/^\d+$/, "Account number must contain only digits"),
  accountName: z.string().min(1, "Account name is required"),
});

export type TransactionFormData = z.infer<typeof transactionFormSchema>;
export type RecipientDetailsData = z.infer<typeof recipientDetailsSchema>;
