"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const WardsData = [
  {
    name: "Kofi Johnson",
    balance: "GHC 53.00",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Ama Owusu",
    balance: "GHC 45.00",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Kwame Mensah",
    balance: "GHC 127.50",
    photo: "https://randomuser.me/api/portraits/men/33.jpg",
  },
];

const DefaultTopUps = [50, 100, 150, 200];

export default function DashboardPage() {
  const router = useRouter();
  const [selectedTopUp, setSelectedTopUp] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");

  const ward = WardsData[0]; 

  return (
    <div className="min-h-screen bg-[url('/dashboard-background.png')] bg-cover bg-center flex items-start justify-center py-6">
       <div className="w-full max-w-md md:max-w-6xl md:flex md:rounded-3xl md:overflow-hidden md:shadow-xl md:bg-white/70 md:backdrop-blur-lg">
         <div className="w-full md:w-1/2 flex flex-col items-center text-center px-6 pt-10 pb-6 md:py-10 md:bg-gradient-to-b md:from-emerald-700 md:to-emerald-800">
          <div className="w-64 h-64 rounded-full border-8 border-white shadow-md overflow-hidden">
            <img
              src={ward.photo}
              alt={ward.name}
              className="object-cover w-full h-full"
            />
          </div>

          <h2 className="mb-4 text-2xl font-bold text-gray-700 md:text-white">
            {ward.name}
          </h2>

          <div className="mt-4">
            <p className=" text-white  text-md">Current Balance</p>
            <h1 className="text-3xl font-extrabold text-gray-700 md:text-white">
              {ward.balance}
            </h1>
          </div>
        </div>

         <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-6 py-6 md:py-12">
          <div className="w-full max-w-md">
            <h3 className="text-lg font-bold mb-1 text-center text-white md:text-emerald-800">
              Top Up
            </h3>

             <div className="grid grid-cols-4 gap-3 p-1 w-full border border-b-0 rounded-xl border-white">
              {DefaultTopUps.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelectedTopUp(amount)}
                  className={`flex flex-col items-center justify-center py-3 rounded-xl border transition-all duration-150 font-bold text-xl ${
                    selectedTopUp === amount
                      ? "bg-emerald-600 border-white text-white shadow-lg"
                      : "bg-[#7EC492] text-white border-white hover:bg-emerald-200"
                  }`}
                >
                  <span className="font-bold">₵{amount}</span>
                </button>
              ))}
            </div>

            <div className="w-6/12 mx-auto mb-4 mt-6 md:w-full md:mx-0">
              <label className="block text-white font-medium mb-2 md:text-emerald-800">
                Custom Amount
              </label>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                 className="w-full px-4 py-3 rounded-xl bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              className="flex items-center justify-center gap-2 w-9/12 mx-auto py-3 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-700 text-white font-semibold shadow-lg md:w-full md:mx-0"
              onClick={() => {
                // mimic proceed behavior
                const amount = selectedTopUp ?? (customAmount ? Number(customAmount) : null);
                console.log("Proceed to payment with:", amount);
              }}
            >
              <ArrowRight className="w-5 h-5" />
              Proceed to Payment
            </button>

            <button
              onClick={() => router.push("/history")}
              className="mt-14 w-full text-white/90 hover:text-white text-lg font-medium underline-offset-4 md:text-emerald-700"
            >
              View activity history →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
