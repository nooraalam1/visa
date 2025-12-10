'use client'
export default function Pricing() {
    return (
        <div className="py-16 md:px-16 ">
            <div className="flex flex-col lg:flex-row justify-center items-start">
                <div className="lg:w-[25%]">
                    <div className="">
                        <button className='btn btn-neutral border-2 rounded-full py-[6px] px-[20px]'>Fee</button>
                    </div>
                    <h1 className="font-bold lg:text-[44px]">
                        Our Levels of Service & Pricing
                    </h1>
                    <p className="text-sm my-4">Choose a pricing plan that fits your business needs perfectly</p>
                    <button className="bg-[#1D70B8] text-white  rounded-full px-8 py-4 my-4">Compare Services (TBD)</button>
                </div>
                <div className="lg:grid grid-cols-3 w-[75%] gap-6 ">

                    <div className="bg-[#F5F5F5] transform transition duration-300 hover:scale-120 rounded-lg  min-h-[556px]">
                        <h1 className="font-bold">Basic Services</h1>
                        <div className="p-8">
                            <h1 className="font-bold">Document Check + Application Review</h1>
                            <h1>From <br /> <span className="text-[#1D70B8] font-bold text-4xl">£199</span></h1>
                            <p>If you want expert advice about the options available to you or if you are preparing your application and want access to First Migration's knowledge and experience, this is the service for you.</p>
                            <button className="btn btn-neutral border-black border-1 rounded-full px-8 py-2">Start Application</button>
                        </div>
                    </div>
                    <div className="bg-[#F5F5F5] transform transition duration-300 hover:scale-120 rounded-lg min-h-[556px]">
                        <h1 className="font-bold">Enhanced Services</h1>
                        <div className="">
                            <button className="bg-[#1D70B8] text-white  rounded-full px-8 py-2 mt-4">Most Popular </button>
                        </div>
                        <div className="p-8">
                            <h1 className="font-bold">Full Application Prep + Submission</h1>
                            <h1>From <br /> <span className="text-[#1D70B8] font-bold text-4xl">£550</span></h1>
                            <p>If you want to prepare your own application, why not take advantage of our Document and Application Review Service. Our specialist team can ensure your application is correctly prepared and all supporting documents meet the requirements for your application to be approved.</p>
                            <button className="btn btn-neutral border-black border-1 rounded-full px-8 py-2">Start Application</button>
                        </div>
                    </div>
                    <div className="bg-[#F5F5F5] transform transition duration-300 hover:scale-120 rounded-lg min-h-[556px]">
                        <h1 className="font-bold">Premium Services</h1>
                        <div className="p-8">
                            <h1 className="font-bold">Full Application Prep + Submission + Support</h1>
                            <h1>From <br /> <span className="text-[#1D70B8] font-bold text-4xl">£1,199</span></h1>
                            <p>Our Full Consultancy Service is for clients looking for an end to end service where we take care of the full application process. We'll provide document lists and templates, complete the application forms and take care of everything else for you.</p>
                            <button className="relative btn btn-neutral border-black border-1 rounded-full px-8 py-2">Start Application</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
