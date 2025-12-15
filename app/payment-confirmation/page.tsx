import { Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <section className="flex justify-center  my-10 p-3 items-center bg-[#f2f2f2]">
      <main className="border border-[#CCF6E5] h-[500px] p-3 md:py-6 md:px-10 bg-white md:w-[45%] rounded-[30px] w-full">
        <div className="flex flex-col gap-4 items-center justify-center">
          <Image
            src="/images/NC BlackTrans BG.png"
            alt="novacrest_logo"
            width={150}
            height={150}
          />
          <Image
            src="/images/CheckCircle.png"
            alt="check-circle_icon"
            width={50}
            height={50}
          />

          <div className="text-center">
            <h2 className="font-medium text-xl text-[#000E10]">
              Your Transaction is Processing
            </h2>
            <p className="font-normal text-[#4F4F4F] text-sm">
              The recipient will receive it shortly
            </p>
          </div>

          <div className="bg-[#F7F7F7] py-4 px-6 rounded-[10px] text-primary w-full flex justify-between text-sm font-normal">
            <p>Transaction ID</p>
            <p className="flex items-center gap-2">
              NC123456789{" "}
              <span>
                <Copy size={15} />
              </span>
            </p>
          </div>

          <Link href={"/"} className="text-primary font-medium text-base mt-20">Go Back Home</Link>
        </div>
      </main>
    </section>
  );
};

export default page;
