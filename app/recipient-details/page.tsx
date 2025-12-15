
import { RecipientDetailsForm } from "@/components/RecipientDetailsForm";

const page = () => {
  return (
    <section className="flex justify-center  my-10 p-3 items-center bg-[#f2f2f2]">
      <main className="border border-[#CCF6E5]  p-3 md:py-6 md:px-10 bg-white md:w-[45%] rounded-[30px] w-full">
        <RecipientDetailsForm />
      </main>
    </section>
  );
};

export default page;
