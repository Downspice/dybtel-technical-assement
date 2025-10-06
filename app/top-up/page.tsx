"use client";
import Button from "@/component/ui/button";
import TextInput from "@/component/ui/input";
import BackButton from "@/component/view/buttons/backButton";
import { useRouter } from "next/navigation";

export default function TopUp() {
  const router = useRouter();
  const handleSubmit = () => {
    router.push("/dashboard");
  };

  return (
    <div className="h-screen flex flex-col justify-end bg-[#67B58D]">
            <div className="h-[42vh] bg-[url('/world-map.png')] bg-cover bg-center"/>

      <div className="bg-gray-50 h-[80vh] p-6  rounded-t-2xl space-y-4">
        <BackButton text={"Back to Login"} route="/login"/>
        <h2 className="text-[#67B58D] ">Top Up</h2>
        <form className="mt-5">
          <div className="flex flex-col gap-6">
            <TextInput id="email" label="Email" type="email" required />

            <TextInput id="phone" label="Phone" type="phone" required />
            <TextInput id="amount" label="Amount" type="number" required />
            <TextInput
              id="wardSerial"
              label="Ward Serial"
              type="number"
              required
            />
            <Button type="button" onClick={handleSubmit} className="w-full">
              Proceed to Payment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
