"use client";

import Table from "@/component/ui/table";
import BackButton from "@/component/view/buttons/backButton";

export const wardData = [
  { id: "001", ward: "Acus Yum", date: "12/03/29", amount: "500" },
  { id: "002", ward: "Bcus Yum", date: "12/03/29", amount: "200" },
  // ... (rest of your data)
  { id: "003", ward: "Kus Yum", date: "12/03/29", amount: "100" },
  { id: "004", ward: "Jus Yum", date: "12/03/29", amount: "200" },
  { id: "005", ward: "Acus Yum", date: "12/03/29", amount: "200" },
  { id: "006", ward: "Acus Yum", date: "12/03/29", amount: "200" },
  { id: "007", ward: "Acus Yum", date: "12/03/29", amount: "200" },
  { id: "008", ward: "Acus Yum", date: "12/03/29", amount: "200" },
  { id: "009", ward: "Acus Yum", date: "12/03/29", amount: "200" },
  { id: "010", ward: "Acus Yum", date: "12/03/29", amount: "200" },
];

export default function History() {
  return (
    // Outer container: Full screen, centered content for desktop
    <div className="min-h-screen bg-[#F0F4F8] flex justify-center">
      {/* Content Container: Limits width on desktop, applies background and mobile styling */}
      <div 
        className="
          w-full 
          max-w-md 
          md:max-w-4xl 
          min-h-screen 
          md:min-h-fit 
          md:h-auto 
          md:my-8 
          md:rounded-2xl 
          md:shadow-2xl 
          flex flex-col 
          bg-[url('/activity-history.png')] 
          bg-cover 
          bg-center 
          rounded-t-[3rem] 
          md:rounded-[1.5rem] 
          text-gray-800
        "
      >
        {/* Header */}
        <div className="px-6 pt-8 pb-8">
          <BackButton text="Back to Dashboard" route="/dashboard" />
        </div>
        
        <h2 className="text-2xl font-bold text-emerald-600 ml-3 mt-6 md:text-center md:ml-0">
          Activity History
        </h2>
        
        {/* Table Container */}
        <div className="flex-1 flex items-start justify-center px-4 py-5 mt-20 md:mt-10 md:py-10">
          {/* Table Card - Slightly wider and more padding on desktop */}
          <div className="w-full max-w-md md:max-w-2xl bg-emerald-600/70 rounded-md shadow-lg overflow-hidden md:p-4">
            <Table headers={["ID", "Ward", "Date", "Amount"]} data={wardData} />
          </div>
        </div>
      </div>
    </div>
  );
}