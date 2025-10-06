"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton({ text ,route}: { text: string;route: string }) {
  const router = useRouter();
  return (
    <button
      onClick={() => route?router.push(route): router.back()}
      className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition font-medium"
    >
      <ArrowLeft size={18} />
      {text}
    </button>
  );
}
