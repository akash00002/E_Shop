import { NavLink } from "react-router-dom";

export default function Logo() {
    return (
        <NavLink to='/'>
            <h1 className="text-[#3199a9] font-serif text-3xl font-bold flex items-center justify-center mr-9">
                E
                {/* <span className="w-2 h-2 bg-[#3199a9] rounded-full mx-0.5" ></span> */}
                Shop<span>.in</span>
            </h1>
        </NavLink>
    );

}