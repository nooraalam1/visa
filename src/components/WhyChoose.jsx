"use client";

import Image from 'next/image'

export default function WhyChoose() {
    return (
        <section id='whyChoose' className='max-w-[1440px] px-3 md:px-[120px]'>
            <div className='w-full'>
                <div className='grid grid-cols-1  lg:grid-cols-2 items-center py-4 gap-4'>
                    <div>
                        <Image src="/assets/wc.png" alt="" className='w-full' width={628} height={864} loading='lazy' />
                    </div>
                    <div>
                        <div className="py-4">
                            <button className='btn btn-neutral border-2 rounded-full py-[6px] px-[20px]'>Why Us</button>
                        </div>
                        <div className="py-4">
                            <h1 className='text-center lg:text-[48px]'>Why Choose UK Visa Clinic</h1>
                            <p className='lg:text-[14px] '>We make the UK visa process simple, transparent, and stress-free. Our qualified consultants provide personalised guidance, ensure your documents meet Home Office standards, and support your application from start to finish.</p>
                        </div>
                        <div className="grid grid-cols-1  lg:grid-cols-2 gap-3 py-4">

                            <div className="bg-[#070707] text-white rounded-lg py-6 px-4 h-[274px] transform transition duration-300 hover:scale-120">
                                <div className=''>

                                    <Image src="/assets/w1.png" alt="" width={50} height={50} className='bg-white rounded-full' />
                                </div>
                                <h1 className='font-bold mt-4 md:mt-8 lg:mt-16'>Qualified Immigration Advisers</h1>
                                <p className='mt-8 text-xs  md:mt-6 text-base lg:mt-4 '>Regulated professionals guiding your application for the highest success rate.</p>
                            </div>
                            <div className="bg-[#E0F1F9] text-black rounded-lg py-6 px-4 h-[274px] transform transition duration-300 hover:scale-120">
                                <div className=''>

                                    <Image src="/assets/w2.png" alt="" width={50} height={50} className='bg-white rounded-full' />
                                </div>
                                <h1 className='font-bold mt-4 md:mt-8 lg:mt-16'>Tailored Visa Strategy</h1>
                                <p className='mt-8 text-xs md:mt-6 lg:mt-4'>Every case is unique — we prepare your application based on your personal circumstances.</p>
                            </div>
                            <div className="bg-[#E0F1F9] text-black rounded-lg py-6 px-4 h-[274px] transform transition duration-300 hover:scale-120">
                                <div className=''>

                                    <Image src="/assets/w3.png" alt="" width={50} height={50} className='bg-white rounded-full' />
                                </div>
                                <h1 className='font-bold mt-4 md:mt-8 lg:mt-16'>Tailored Visa Strategy</h1>
                                <p className='mt-8 text-xs md:mt-6 lg:mt-4'>Every case is unique — we prepare your application based on your personal circumstances.</p>
                            </div>
                            <div className="bg-[#E0F1F9] text-black rounded-lg py-6 px-4 h-[274px] transform transition duration-300 hover:scale-120">
                                <div className=''>

                                    <Image src="/assets/w4.png" alt="" width={50} height={50} className='bg-white rounded-full' />
                                </div>
                                <h1 className='font-bold mt-4 md:mt-8 lg:mt-16'>End-to-End Support</h1>
                                <p className='mt-8 text-xs md:mt-6 lg:mt-4'>From eligibility check to submission, we handle the entire process.</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
