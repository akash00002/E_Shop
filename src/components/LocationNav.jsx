import Location from "./Location";
import { FaTruckFast } from "react-icons/fa6";
import { IoReturnDownBackOutline } from "react-icons/io5";
import { FaShieldAlt } from "react-icons/fa";

export default function LocationNav() {
    return (

        < div className="w-full bg-[#071222] text-[13px] flex flex-col items-center gap-2 py-2 px-4 md:flex-row md:items-center md:justify-between md:h-8 md:py-0" >

            <Location />
            <div className="hidden text-[#b1b7ba] md:flex md:flex-row md:gap-4">
                <div className="flex gap-1 items-center">
                    <FaTruckFast size={16} className="text-[#54868d]" />
                    Trusted Shipping
                </div>
                <div className="flex gap-1 items-center">
                    <IoReturnDownBackOutline size={16} className="text-[#54868d]" />
                    Easy RETURNS
                </div>
                <div className="flex gap-1 items-center">
                    <FaShieldAlt size={16} className="text-[#54868d]" />
                    Secure Shipping
                </div>
            </div>
        </div >
    )
}