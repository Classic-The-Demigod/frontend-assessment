"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  recipientDetailsSchema,
  RecipientDetailsData,
} from "@/lib/validations/checkout";
import { BANKS } from "@/lib/constants/checkout";
import { useCheckout } from "@/contexts/CheckoutContext";
import { useState, useEffect } from "react";

export function RecipientDetailsForm() {
  const router = useRouter();
  const { setRecipientData, checkoutState } = useCheckout();
  const [accountName, setAccountName] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RecipientDetailsData>({
    resolver: zodResolver(recipientDetailsSchema),
    defaultValues: {
      bank: "",
      accountNumber: "",
      accountName: "",
    },
  });

  const accountNumber = watch("accountNumber");
  const bank = watch("bank");


  useEffect(() => {
    if (accountNumber?.length === 10 && bank) {
      setIsVerifying(true);

  
      setTimeout(() => {
        const mockAccountName = "ODUTUGA GBEKE";
        setAccountName(mockAccountName);
        setValue("accountName", mockAccountName);
        setIsVerifying(false);
      }, 1000);
    } else {
      setAccountName("");
      setValue("accountName", "");
    }
  }, [accountNumber, bank, setValue]);

  const onSubmit = async (data: RecipientDetailsData) => {
    try {
      console.log("Recipient Details Data:", data);
      console.log("Complete Checkout State:", {
        transaction: checkoutState.transaction,
        recipient: data,
      });

 
      setRecipientData(data);

      await new Promise((resolve) => setTimeout(resolve, 1000));


      router.push("/payment-confirmation");
    } catch (error) {
      console.error("Recipient details submission error:", error);
    }
  };

  return (
    <div className="my-8 font-sans">
      <div className="flex relative items-center mb-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="cursor-pointer"
        >
          <span>
            <Image
              src="/icons/ArrowLeft.svg"
              alt="back"
              width={20}
              height={20}
            />
          </span>
        </button>

        <h2 className="text-lg text-primary font-medium mx-auto">
          Recipient Details
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-sans">
        <div className="flex flex-col gap-4">
          <label className="font-medium text-primary text-[16px]">Bank</label>
          <Controller
            name="bank"
            control={control}
            render={({ field }) => (
              <>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger
                    className={`w-full flex justify-between p-6 rounded-[30px] text-primary font-normal ${
                      errors.bank ? "border-red-500" : ""
                    }`}
                  >
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {BANKS.map((bank) => (
                      <SelectItem key={bank.id} value={bank.id}>
                        {bank.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.bank && (
                  <p className="text-red-500 text-xs">{errors.bank.message}</p>
                )}
              </>
            )}
          />
        </div>

        <div className="flex flex-col gap-4">
          <label className="font-medium text-primary text-[16px]">
            Account Number
          </label>
          <Input
            className={`w-full flex justify-between p-6 rounded-[30px] text-primary font-normal ${
              errors.accountNumber ? "border-red-500" : ""
            }`}
            type="text"
            placeholder="Enter your account number"
            maxLength={10}
            {...register("accountNumber")}
          />
          {errors.accountNumber && (
            <p className="text-red-500 text-xs">
              {errors.accountNumber.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <label className="font-medium text-primary text-[16px]">
            Account Name
          </label>
          <div className="w-full flex justify-between py-3 px-5 rounded-[30px] text-primary font-normal border border-border bg-[#f2f2f2]">
            <h2 className="font-normal text-base">
              {isVerifying
                ? "Verifying..."
                : accountName || "Account name will appear here"}
            </h2>
          </div>
          {errors.accountName && (
            <p className="text-red-500 text-xs">{errors.accountName.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting || !accountName}
          className="rounded-[30px] text-[#E6FBF2] p-6 w-full font-instrument-sans mt-20"
        >
          {isSubmitting ? "Processing..." : "Next"}
        </Button>
      </form>
    </div>
  );
}
