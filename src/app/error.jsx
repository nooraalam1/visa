"use client";
import Link from "next/link";
import { poppins } from "@/lib/fonts";

export default function Error({ error, reset }) {
  const message = typeof error?.message === "string" ? error.message : "Something went wrong";
  return (
    <section className="min-h-[60vh] bg-gradient-to-b from-[#FFFFFF] to-[#C2E5FF] flex items-center justify-center px-4">
      <div className="text-center max-w-[760px]">
        <h1 className={`${poppins.className} text-black text-[32px] md:text-[40px] font-[600]`}>Unexpected error</h1>
        <p className={`${poppins.className} text-black/70 mt-3`}>{message}</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button onClick={() => reset()} className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0A66FF] text-white font-semibold">Try again</button>
          <Link href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#006FCF] text-white font-semibold hover:bg-[#006FCF96]">Go to Home</Link>
        </div>
      </div>
    </section>
  );
}

