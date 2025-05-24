import { FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";

export default function Header() {
    return (
        <div className="w-full border-b border-gray-200">
           

            {/* Header Main */}
            <div className="flex flex-wrap justify-between items-center px-6 py-4">
                {/* Navigation Menu */}
                <nav className="flex space-x-6 text-gray-600 font-medium">
                    <a href="#" className="hover:text-indigo-500">Home</a>
                    <a href="#" className="hover:text-indigo-500">Shop</a>
                    <a href="#" className="hover:text-indigo-500">Pages</a>
                    <a href="#" className="hover:text-indigo-500">Blog</a>
                    <a href="#" className="hover:text-indigo-500">Contact</a>
                </nav>

                {/* Search Bar */}
                <div className="relative w-full max-w-sm my-2 md:my-0">
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full border border-gray-300 rounded-md py-2 pl-4 pr-10 outline-none"
                    />
                    <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>

                {/* Auth Links */}
                <div className="flex space-x-4 text-sm font-medium text-indigo-600">
                    <a href="#" className="hover:underline">Login</a>
                    <a href="#" className="hover:underline">Register</a>
                </div>
            </div>
        </div>
    );
}
