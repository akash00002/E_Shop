
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
import {
    FaCcVisa,
    FaCcMastercard,
    FaCcPaypal,
    FaCcAmex,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main grid for links and newsletter */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Column 1: Shop Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Shop</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Men's</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Women's</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Kids'</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Sale</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">New Arrivals</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Help Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Help</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Contact Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">FAQ</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Track Your Order</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Store Locator</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Company Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors duration-200">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Press</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-200">Affiliates</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Subscribe & Social */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Stay Connected</h3>
                        <p className="mb-4 text-sm">Get 10% off your first order when you sign up for our newsletter.</p>
                        <form>
                            <div className="flex flex-col space-y-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
                                />
                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md transition-colors duration-200"
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>

                        {/* Social Icons */}
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="Facebook">
                                <FaFacebookF size={20} />
                            </a>
                            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="Twitter">
                                <FaTwitter size={20} />
                            </a>
                            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="Instagram">
                                <FaInstagram size={20} />
                            </a>
                            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="YouTube">
                                <FaYoutube size={20} />
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar: Copyright & Payment Icons */}
                <div className="border-t border-gray-800 mt-10 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm">

                        <p className="text-center md:text-left mb-4 md:mb-0">
                            © 2025 Your E-Shop Name. All rights reserved.
                        </p>

                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white">Privacy Policy</a>
                            <a href="#" className="hover:text-white">Terms of Service</a>
                        </div>

                        <div className="flex space-x-3 mt-4 md:mt-0">
                            <FaCcVisa size={32} />
                            <FaCcMastercard size={32} />
                            <FaCcPaypal size={32} />
                            <FaCcAmex size={32} />
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}