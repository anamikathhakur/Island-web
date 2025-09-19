import { Link } from "react-router-dom";
import { BeakerIcon } from '@heroicons/react/solid'; 
import { useState } from "react";


const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

     const HamburgerIcon = ({ className }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className={className}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
        </svg>
    );
    return (
        <>
            <main className="overflow-hidden z-2">
                <nav className=" max-w-full h-[65px] flex px-[50px] py-[15px] justify-between ">
                    <div className="logo text-[20px] font-[600]">
                        <Link to="/" className="font-[600] text-[24px]">island</Link>
                    </div>
                    <div className="nav-links hidden md:flex pl-[70px] py-[7px]">
                        <ul className="flex gap-[60px] text-[16px] md:gap-[25px] lg:gap-[40px]">
                            <li><Link to="/">Our Tour</Link></li>
                            <li><Link to="/about">About us</Link></li>
                            <li><Link to="/contact">Booking</Link></li>
                            <li><Link to="/services">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="md:flex gap-[50px] md:gap-[30px] hidden cursor-pointer">
                        <div className="rounded-xl bg-blue-700 text-white pt-[3px]  h-[32px] px-[20px]">Register</div>
                    </div>
                    <div className="flex md:hidden pt-[7px]" onClick={() => setIsOpen(!isOpen)}>
                          <HamburgerIcon className="w-6 h-6 text-purple-500" />
                    </div>
                </nav>

                    <div
                 
                className={`md:hidden fixed top-[65px] left-0 w-[100%] m-auto bg-white shadow-lg overflow-hidden transition-min-height duration-500 ease-in-out ${
                    isOpen ? "max-h-[500px]" : "max-h-0"
                } z-50`}
            >
                <div className="flex z-1000 flex-col p-4 space-y-4 pl-[50px] py-[7px]">
                    <Link to="/" className="block text-lg">Our Tour</Link>
                    <Link to="/about" className="block text-lg">About us</Link>
                    <Link to="/contact" className="block text-lg">Booking</Link>
                    <Link to="/services" className="block text-lg">Contact</Link>
                    <div className="rounded-xl bg-blue-700 text-white w-[150px] mb-[30px] pt-[3px] h-[32px] px-[20px] text-center cursor-pointer">
                        Register
                    </div>
                </div>
            </div>

            </main>
        </>
    )
}

export default Navbar;