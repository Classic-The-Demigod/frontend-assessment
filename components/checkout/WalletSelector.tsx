"use client";
import Image from "next/image";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Wallet } from "@/lib/types/checkout";
import { WALLETS } from "@/lib/constants/checkout";

interface WalletSelectorProps {
  label: string;
  selectedWallet: string;
  onSelect: (walletId: string) => void;
  error?: string;
}

export function WalletSelector({
  label,
  selectedWallet,
  onSelect,
  error,
}: WalletSelectorProps) {
  const selected = WALLETS.find((w: Wallet) => w.id === selectedWallet);

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-4">
        <label className="font-medium text-primary text-[16px]">{label}</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={`w-full flex justify-between p-6 rounded-[30px] text-primary font-normal ${
                error ? "border-red-500" : ""
              }`}
            >
              {selected ? selected.name : "Select wallet"}
              <span>
                <Image
                  src="/icons/CaretDown.svg"
                  alt="dropdown"
                  width={20}
                  height={20}
                />
              </span>
            </Button>
          </PopoverTrigger>

          <PopoverContent className="p-4 space-y-2 w-full rounded-4xl">
            {WALLETS.map((wallet: Wallet) => (
              <button
                key={wallet.id}
                onClick={() => onSelect(wallet.id)}
                className="flex w-full items-center gap-3 rounded-lg p-3 hover:bg-muted"
              >
                <Image
                  src={wallet.icon}
                  alt={wallet.name}
                  width={24}
                  height={24}
                />
                <span className="text-sm">{wallet.name}</span>
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
