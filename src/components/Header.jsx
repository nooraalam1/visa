
import { FiPhone } from "react-icons/fi";

export default function Header() {
  return (
    <div>
      <div className='fixed top-0 left-0 w-full text-xs text-center md:text-base flex items-center justify-between  bg-[#1D70B8] text-white py-2 px-4 md:px-16 md:py-6 z-50'>
        <h1>17+ Years of Experience</h1>
        <div className="flex justify-center items-center gap-2">
          <FiPhone />
          <p>Need Quick Response? Call US <a href="tel:+1 (333) 000-0000">+1 (333) 000-0000</a></p>
        </div>
      </div>
    </div>
  )
}
