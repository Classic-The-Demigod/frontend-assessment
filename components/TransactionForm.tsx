"use client";
import { useForm, Controller } from "react-hook-form";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

import {
  transactionFormSchema,
  TransactionFormData,
} from "@/lib/validations/checkout";
import { CRYPTO_CURRENCIES, FIAT_CURRENCIES } from "@/lib/constants/checkout";
import { useCheckout } from "@/contexts/CheckoutContext";
import { useEffect } from "react";
import { CurrencySelector } from "./checkout/CurrencySelector";
import { WalletSelector } from "./checkout/WalletSelector";
import { zodResolver } from "@hookform/resolvers/zod";

export function TransactionForm() {
  const router = useRouter();
  const { setTransactionData } = useCheckout();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      payAmount: "",
      payCurrency: "eth",
      receiveAmount: "",
      receiveCurrency: "ngn",
      payFromWallet: "",
      payToWallet: "",
    },
  });

  const payAmount = watch("payAmount");
  const payCurrency = watch("payCurrency");
  const receiveCurrency = watch("receiveCurrency");

  useEffect(() => {
    if (payAmount && payCurrency && receiveCurrency) {
      const mockRate = payCurrency === "eth" ? 1600000 : 1000;
      const receiveAmount = (parseFloat(payAmount) * mockRate).toFixed(2);
      setValue("receiveAmount", receiveAmount);
    }
  }, [payAmount, payCurrency, receiveCurrency, setValue]);

  const onSubmit = async (data: TransactionFormData) => {
    try {
      console.log("Transaction Form Data:", data);

      setTransactionData(data);

      await new Promise((resolve) => setTimeout(resolve, 500));

      router.push("/recipient-details");
    } catch (error) {
      console.error("Transaction submission error:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="my-8 font-sans space-y-4"
    >
      <div className="border border-border rounded-[30px] p-6">
        <p className="text-text-gray text-xs">You pay</p>
        <div className="flex md:flex-row flex-col justify-between items-center">
          <div className="flex-1">
            <input
              type="text"
              className="border-0 outline-0 text-[24px] font-semibold w-full"
              placeholder="0.00"
              {...register("payAmount")}
            />
            {errors.payAmount && (
              <p className="text-red-500 text-xs mt-1">
                {errors.payAmount.message}
              </p>
            )}
          </div>
          <Controller
            name="payCurrency"
            control={control}
            render={({ field }) => (
              <CurrencySelector
                currencies={CRYPTO_CURRENCIES}
                selectedCurrency={field.value}
                onSelect={field.onChange}
                error={errors.payCurrency?.message}
              />
            )}
          />
        </div>
      </div>

      <div className="border border-border rounded-[30px] p-6">
        <p className="text-text-gray text-xs">You receive</p>
        <div className="flex md:flex-row flex-col justify-between items-center">
          <div className="flex-1">
            <input
              type="text"
              className="border-0 outline-0 text-[24px] font-semibold w-full bg-transparent"
              placeholder="0.00"
              readOnly
              {...register("receiveAmount")}
            />
            {errors.receiveAmount && (
              <p className="text-red-500 text-xs mt-1">
                {errors.receiveAmount.message}
              </p>
            )}
          </div>
          <Controller
            name="receiveCurrency"
            control={control}
            render={({ field }) => (
              <CurrencySelector
                currencies={FIAT_CURRENCIES}
                selectedCurrency={field.value}
                onSelect={field.onChange}
                error={errors.receiveCurrency?.message}
              />
            )}
          />
        </div>
      </div>

      <Controller
        name="payFromWallet"
        control={control}
        render={({ field }) => (
          <WalletSelector
            label="Pay From"
            selectedWallet={field.value}
            onSelect={field.onChange}
            error={errors.payFromWallet?.message}
          />
        )}
      />

      <Controller
        name="payToWallet"
        control={control}
        render={({ field }) => (
          <WalletSelector
            label="Pay To"
            selectedWallet={field.value}
            onSelect={field.onChange}
            error={errors.payToWallet?.message}
          />
        )}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="rounded-[30px] text-[#E6FBF2] p-6 w-full font-instrument-sans mt-4"
      >
        {isSubmitting ? "Processing..." : "Convert Now"}
      </Button>
    </form>
  );
}
