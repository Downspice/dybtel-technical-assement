"use client";
import Button from "@/component/ui/button";
import TextInput from "@/component/ui/input";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const handleSubmit = () => {
    router.push("/dashboard");
  };

  return (
    // Outer container for centering and max-width on desktop
    <div className="h-screen bg-[#67B58D] flex justify-center items-center">
      {/* Container for the actual content - full height/width on mobile, max width on desktop */}
      <div className="w-full h-full md:w-[420px] md:h-[750px] md:shadow-2xl md:rounded-xl flex flex-col justify-end overflow-hidden">
        {/*
          Mobile: h-screen
          Desktop: h-full (of the 750px container)
          
          The background color is moved here to apply to the desktop container.
        */}
        <div className="h-[40vh] bg-[url('/world-map.png')] bg-cover bg-center" />
        
        {/* Login form area */}
        <div className="h-[60dvh] bg-gray-100 p-8 flex flex-col rounded-t-2xl md:rounded-t-xl space-y-4">
          <h1 className="text-2xl font-bold mb-4 text-[#2CAF51]">Login</h1>

          <form className="mt-8">
            <div className="flex flex-col gap-4">
              <TextInput
                id="email"
                label="Email"
                type="email"
                required
              />

              <TextInput
                id="password"
                label="Password"
                type="password"
                required
              />
              <Button type="button" onClick={handleSubmit} className="shadow-xl">
                Login
              </Button>
            </div>
          </form>
          <div className="mt-8 flex justify-center font-medium text-gray-600">
            Don't have an account ?{" "}
            <span className="font-bold text-[#2CAF51] ml-1">{"  "} Signup</span>
          </div>
          <div className="mt-8 flex justify-center font-medium text-gray-600">
            Don't have an account ?{" "}
            <span onClick={() => router.push("/top-up")} className="font-bold text-[#2CAF51] ml-1 cursor-pointer">{"  "} Quick Top Up</span>
          </div>
        </div>
      </div>
    </div>
  );
}