import React from 'react'
import Image from 'next/image'
import { BsFacebook, BsTwitter, BsLinkedin } from "react-icons/bs";
export default function Footer() {
  return (
    <div className="md:px-16">
      < div >
        <div className="flex justify-between">
          <div className='flex items-center justify-center py-4 gap-2'>
            <Image src="/assets/bird.png" alt="Logo" width={65} height={65} />
            <p>
              <span className="font-bold">UK</span> <br />VISA <br /> CLINIC.
            </p>
          </div>
          <div className="py-4">
            <p className='text-sm text-start py-2'>Join our newsletter for exclusive updates</p>
            <div className='grid grid-cols-1 lg:grid-cols-2'>
              <input type="email" placeholder="Enter your email" className='px-[14px] py-[8px] rounded-full border-2' />
              <button className='bg-[#1D70B8] text-white rounded-full w-[160px] h-[44px]'>Join</button>
            </div>
          </div>
        </div>
        <hr />
        <div
          className="py-4 grid grid-cols-1 text-center md:grid-cols-2 lg:grid-cols-4 bg-cover bg-center bg-no-repeat "
          style={{
            backgroundImage: "url('/assets/map.png')",
          }}
        >
          <div>
            <h1 className='text-[#1D70B8] font-bold'>Business</h1>
            <p>Secondment Worker</p>
            <p>Senior or Specialist Worker</p>
            <p>Service Supplier</p>
            <p>Youth Mobility Scheme</p>
            <p>Health & Care Worker</p>
            <p>Health and Care Worker Dependant</p>
            <p>International Sportsperson</p>
            <p>International Sportsperson Dependant</p>
            <p>Business Visitor</p>
            <p>Sponsor Licence</p>
            <p>Skilled Worker</p>
            <p>Skilled Worker Dependant</p>
            <p>Expansion Worker</p>
            <p>Global Mobility Business</p>
            <p>High Potential Individual</p>
            <p>High Potential Individual Dependent</p>
          </div>
          <div>
            <h1 className='text-[#1D70B8] font-bold'>Family</h1>
            <p>Spouse Extension</p>
            <p>Parent of a Child</p>
            <p>Ancestry Extension Spouse</p>
            <p>Spouse</p>
            <p>Civil Partnership</p>
            <p>Proposed Civil Partner</p>
            <p>Fiance</p>
            <p>Partner</p>
            <p>Unmarried Partner</p>
            <p>PBS Dependent</p>
            <p>Ancestry</p>
            <p>Ancestry Dependent</p>
            <p>MNI From Registering A Child As British</p>
          </div>
          <div>
            <h1 className='text-[#1D70B8] font-bold'>Student</h1>
            <p>Student</p>
            <p>Parent of a Child Student</p>
            <p>Graduate</p>
            <p>Graduate Dependent</p>
            <p>UK Student Dependent</p>
            <p>Graduate Trainee</p>
          </div>
          <div>
            <h1 className='text-[#1D70B8] font-bold'>British Citizenship & ILR</h1>
            <p>Indefinte Leave to Remain for Spouses</p>
            <p>EEA Settled & Pre-settled Status</p>
            <p>ILR for Skilled Workers</p>
            <p>ILR for Ancestry</p>
            <p>British Citizenship</p>
            <p>Indefinite Leave To Remain (ILR)</p>
          </div>
        </div>
        <div className="py-4 grid grid-cols-1 items-center lg:grid-cols-3">
          <div className='flex items-center justify-center gap-4'>
            <div className='bg-[#1D70B8] rounded-md p-4'>
              <Image src="/assets/phone.png" alt="Logo" width={20} height={20} />
            </div>
            <div>
              <p className='text-xs'>Customer Care</p>
              <p className='text-[#1D70B8]'>+00000000000</p>
            </div>
          </div>
          <div className='flex items-center justify-center gap-4'>
            <div className='bg-[#1D70B8] rounded-md p-4'>
              <Image src="/assets/message.png" alt="Logo" width={20} height={20} />
            </div>
            <div>
              <p className='text-xs'>Support</p>
              <p className='text-[#1D70B8]'>+support@ukvisaclinc.com</p>
            </div>
          </div>
          <div className='flex items-center justify-center gap-4'>
            <div className='bg-[#1D70B8] rounded-md p-4'>
              <Image src="/assets/sms.png" alt="Logo" width={20} height={20} />
            </div>
            <div>
              <p className='text-xs'>Email</p>
              <p className='text-[#1D70B8]'>info@example.com</p>
            </div>
          </div>
        </div>

        <hr />

        <div className='py-4 lg:flex justify-center items-center gap-8'>
          <div>
            <p className='text-xs text-center'>UK Visa Clinic is a private immigration consultancy providing advice and representation, and is not affiliated with the UK Home Office. We deliver comprehensive UK immigration solutions for both individuals and <br />corporate clients at tailored prices. All visa decisions are made solely by the UK Home Office. All content is copyright © UK Visa Clinic 2024.</p>
          </div>
          <div className='flex items-center justify-center gap-4 '>

            <BsFacebook />
            <BsTwitter />
            <BsLinkedin />
          </div>
        </div>
      </div >

    </div >
  )
}
