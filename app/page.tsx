"use client";
import CheckoutForm from "@/components/form/CheckoutForm";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const [tab, setTab] = useState<string>("crypto-to-cash");

  return (
    <section className="flex justify-center  my-10 items-center bg-[#f2f2f2]">
      <main className="border border-[#CCF6E5] p-3 md:py-6 md:px-10 bg-white rounded-[30px]">
        <header className="w-full flex items-center justify-center">
          <div className="flex w-fit justify-center items-center gap-2 bg-[#F2F2F2] rounded-full">
            <Button
              onClick={() => setTab("crypto-to-cash")}
              className="px-4 py-1 font-sans text-xs rounded-full"
              variant={tab === "crypto-to-cash" ? "default" : "ghost"}
            >
              Crypto to Cash
            </Button>
            <Button
              onClick={() => setTab("cash-to-crypto")}
              className="px-4 py-1 text-xs rounded-full"
              variant={tab === "cash-to-crypto" ? "default" : "ghost"}
            >
              Crypto to Cash
            </Button>
            <Button
              onClick={() => setTab("crypto-to-flatcoin")}
              className="px-4 py-1 text-xs rounded-full"
              variant={tab === "crypto-to-flatcoin" ? "default" : "ghost"}
            >
              Crypto to Cash
            </Button>
          </div>
        </header>
        {tab === "crypto-to-cash" ? <CheckoutForm /> : <p>Coming soon....</p>}
      </main>
    </section>
  );
}
