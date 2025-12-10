import Link from "next/link";
import { playfair, poppins } from "@/lib/fonts";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] bg-gradient-to-b from-[#FFFFFF] to-[#C2E5FF] flex items-center justify-center px-4">
      <div className="text-center max-w-[760px]">
        <p className={`${playfair.className} italic text-black text-[18px] font-[700]`}>404</p>
        <h1 className={`${poppins.className} text-black text-[32px] md:text-[40px] font-[600]`}>Page not found</h1>
        <p className={`${poppins.className} text-black/70 mt-3`}>The page you’re looking for doesn’t exist or may have been moved.</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#006FCF] text-white font-semibold hover:bg-[#006FCF96]">Go to Home</Link>
          {/* <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#0A66FF] text-[#0A66FF] font-semibold bg-white">Contact Support</Link> */}
        </div>
      </div>
    </section>
  );
}

