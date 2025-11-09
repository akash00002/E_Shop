import CategoryBtn from "./CategoryBtn";
import {
    GiLipstick,
    GiClothes,
    GiPerfumeBottle,
    GiRunningShoe,
    GiWatch,
    GiCookingPot
} from "react-icons/gi";
import { FaLaptop, FaMobileAlt } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Category() {
    return (
        <div className="relative w-[95vw] mx-auto my-10 flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-start tracking-normal">

            <h1 className="font-bold text-2xl text-center lg:text-3xl lg:text-left lg:w-[35%]">
                Shop by Category
            </h1>
            <div className="lg:w-[65%] flex flex-col gap-4 lg:gap-5">

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
                    <CategoryBtn icon={GiLipstick} title="Personal Care" />
                    <CategoryBtn icon={GiPerfumeBottle} title="Fragrance" />
                    <NavLink to='/clothes'>
                        <CategoryBtn icon={GiClothes} title="Clothing" />
                    </NavLink>
                    <CategoryBtn icon={GiRunningShoe} title="Footwear" />
                </div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
                    <NavLink to='/watch'>
                        <CategoryBtn icon={GiWatch} title="Watches" />
                    </NavLink>
                    <CategoryBtn icon={GiCookingPot} title="Home & Kitchen" />
                    <CategoryBtn icon={FaLaptop} title="Electronics" />
                    <CategoryBtn icon={FaMobileAlt} title="Mobiles" />
                </div>
            </div>
        </div>
    );
}