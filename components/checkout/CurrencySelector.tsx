"use client";
import Image from "next/image";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Currency } from "@/lib/types/checkout";

interface CurrencySelectorProps {
  currencies: Currency[];
  selectedCurrency: string;
  onSelect: (currencyId: string) => void;
  error?: string;
}

export function CurrencySelector({
  currencies,
  selectedCurrency,
  onSelect,
  error,
}: CurrencySelectorProps) {
  const selected = currencies.find((c) => c.id === selectedCurrency);

  return (
    <div>
      <Popover>
        <PopoverTrigger
          className={`bg-[#F7F7F7] border ${
            error ? "border-red-500" : "border-border"
          } rounded-[30px] md:py-2 md:px-3 py-1 px-3 flex items-center gap-2`}
        >
          {selected && (
            <Image
              src={selected.icon}
              alt={selected.name}
              width={20}
              height={20}
            />
          )}
          <p className="text-sm">{selected ? selected.symbol : "Select"}</p>
          <Image
            src="/icons/CaretDown.svg"
            alt="dropdown"
            width={20}
            height={20}
          />
        </PopoverTrigger>
        <PopoverContent align="end" className="w-56 rounded-4xl">
          <Command>
            <CommandInput placeholder="Search" />
            <CommandList className="mt-2">
              {currencies.map((currency) => (
                <CommandItem
                  key={currency.id}
                  onSelect={() => onSelect(currency.id)}
                >
                  <span>
                    <Image
                      src={currency.icon}
                      alt={currency.name}
                      width={20}
                      height={20}
                    />
                  </span>
                  {currency.name}
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
