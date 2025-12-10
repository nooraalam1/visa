"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [visaOpen, setVisaOpen] = useState(false);
  const [knowledgeOpen, setKnowledgeOpen] = useState(false);

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(/assets/hero.jpg)" }}
    >
      {/* =============== NAVIGATION BAR =============== */}
      <div className="w-full bg-neutral bg-opacity-60 backdrop-blur-md text-white shadow mt-18">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <Image src="/assets/bird.png" alt="UK VISA" width={55} height={55} />
            <p className="text-xs md:text-sm leading-tight">
              <span className="font-bold">UK</span> <br /> VISA <br /> CLINIC.
            </p>
          </div>

          {/* HAMBURGER (mobile only) */}
          <button
            className="lg:hidden block text-white text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex gap-6 items-center">

            {/* Visa Types */}
            <li className="relative group cursor-pointer">
              <span className="hover:text-gray-300">Visa Types ▾</span>
              <ul className="absolute left-0 bg-neutral text-white mt-2 w-40 rounded-lg shadow-lg hidden group-hover:block">
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">Student Visa</Link></li>
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">Work Visa</Link></li>
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">Family Visa</Link></li>
              </ul>
            </li>

            <li className="hover:text-gray-300">
              <Link href="#">Costs</Link>
            </li>

            {/* Knowledge Center */}
            <li className="relative group cursor-pointer">
              <span className="hover:text-gray-300">Knowledge Center ▾</span>
              <ul className="absolute left-0 bg-neutral text-white mt-2 w-48 rounded-lg shadow-lg hidden group-hover:block">
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">Articles</Link></li>
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">Guides</Link></li>
                <li className="px-4 py-2 hover:bg-gray-700"><Link href="#">FAQ</Link></li>
              </ul>
            </li>

            <li className="hover:text-gray-300"><Link href="#">Blog</Link></li>
            <li className="hover:text-gray-300"><Link href="#">About</Link></li>
            <li className="hover:text-gray-300"><Link href="#">Contact Us</Link></li>
          </ul>

          {/* RIGHT BUTTON (desktop) */}
          <div className="hidden lg:block">
            <button className="bg-white text-[#1D70B8] font-bold py-3 px-6 rounded-full flex items-center gap-2">
              <Image src="/assets/calendar.png" alt="visa" width={20} height={20} />
              Book a Free Assessment
            </button>
          </div>

        </div>

        {/* MOBILE DROPDOWN MENU */}
        {isOpen && (
          <ul className="lg:hidden bg-neutral text-white px-4 pb-4 space-y-2">

            {/* Visa Types Mobile */}
            <li>
              <button
                onClick={() => setVisaOpen(!visaOpen)}
                className="w-full flex justify-between items-center py-2"
              >
                Visa Types ▾
              </button>
              {visaOpen && (
                <ul className="pl-4 space-y-1">
                  <li><Link href="#">Student Visa</Link></li>
                  <li><Link href="#">Work Visa</Link></li>
                  <li><Link href="#">Family Visa</Link></li>
                </ul>
              )}
            </li>

            <li><Link href="#">Costs</Link></li>

            {/* Knowledge Center Mobile */}
            <li>
              <button
                onClick={() => setKnowledgeOpen(!knowledgeOpen)}
                className="w-full flex justify-between items-center py-2"
              >
                Knowledge Center ▾
              </button>
              {knowledgeOpen && (
                <ul className="pl-4 space-y-1">
                  <li><Link href="#">Articles</Link></li>
                  <li><Link href="#">Guides</Link></li>
                  <li><Link href="#">FAQ</Link></li>
                </ul>
              )}
            </li>

            <li><Link href="#">Blog</Link></li>
            <li><Link href="#">About</Link></li>
            <li><Link href="#">Contact Us</Link></li>

            {/* Button (Mobile) */}
            <button className="bg-white text-[#1D70B8] font-bold py-3 px-6 mt-2 rounded-full flex items-center gap-2">
              <Image src="/assets/calendar.png" alt="visa" width={20} height={20} />
              Book a Free Assessment
            </button>
          </ul>
        )}
      </div>

      {/* =============== HERO CONTENT (UNCHANGED) =============== */}
      <div className="relative z-10 px-4 pt-28 md:px-10">

        {/* People Images */}
        <div className="flex flex-col md:flex-row justify-center items-center mt-10 gap-3">
          <div className="flex items-center justify-center -space-x-5">
            <Image src="/assets/Ellipse 1.png" alt="" width={55} height={55} />
            <Image src="/assets/Ellipse 2.png" alt="" width={55} height={55} />
            <Image src="/assets/Ellipse 3.png" alt="" width={55} height={55} />
            <Image src="/assets/Ellipse 4.png" alt="" width={55} height={55} />
          </div>

          <div className="text-white flex gap-2 text-xs md:text-sm text-center md:text-left">
            <p className="font-bold">1000+</p>
            <p>Happy <br /> Customers</p>
          </div>
        </div>

        {/* Title */}
        <div className="text-white mt-6 px-2">
          <h1 className="text-xs md:text-2xl lg:text-[40px] text-center leading-relaxed">
            Choose the level of expert support that best fits your
            <br className="hidden lg:block" /> visa needs
          </h1>

          <p className="text-[10px] md:text-sm lg:text-[16px] text-center mt-2 leading-relaxed">
            All our services are delivered by qualified immigration advisers who ensure your
            application is accurate, compliant, and handled with
            <br className="hidden lg:block" /> complete care.
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center items-center my-6">
          <button className="bg-[#FFC62B] text-white text-xs md:text-sm lg:text-[16px] py-3 px-6 lg:p-6 rounded-full">
            Speak to an Immigration Expert
          </button>
        </div>

        {/* Review Section */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-3 text-white text-xs px-4 pb-10">
          <div>People are loving us on these platforms</div>

          <div>
            <Image src="/assets/img.png" alt="" width={220} height={220} />
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-2">
            <p>Excellent</p>
            <Image src="/assets/stars.png" alt="" width={100} height={100} />
            <div className="flex items-center gap-1">
              <Image src="/assets/Shape.png" alt="" width={18} height={18} />
              <p>Trustpilot</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


