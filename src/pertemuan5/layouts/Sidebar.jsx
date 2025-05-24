import { MdOutlineFastfood } from "react-icons/md"; 
import { MdPeopleOutline } from "react-icons/md"; 
import { MdDashboard } from "react-icons/md"; 
import { MdToys, MdCategory, MdEco, MdFavorite } from "react-icons/md";
import { FaCubes, FaPuzzlePiece } from "react-icons/fa";
import { GiBabyBottle } from "react-icons/gi";
import { FaPlus } from "react-icons/fa";

const categories = [
    "Pakain Bayi",
    "Mainan Bayi",
    "Peralatan Bayi",
    "Makanan",

    
];
export default function Sidebar() {
    return (
        <div id="sidebar" className="flex min-h-screen w-90 flex-col bg-blue-200 p-10 shadow-lg">
            {/* Logo */}
            <div id="sidebar-logo" className="flex flex-col">
                <span id="logo-title" className="font-poppins-extrabold text-[48px] text-gray-900">
		                BABYSHOP <b id="logo-dot" className="text-hijau"></b>
		            </span>
                
            </div>

            {/* List Menu */}
            <div>
                <h2 className="text-lg font-semibold mb-3">Product categories</h2>
                <ul className="space-y-2 text-gray-900">
                    {categories.map((cat) => (
                        <li
                            key={cat}
                            className={`flex items-center gap-2 pl-2 border-l-4 ${
                                cat === "Educational Toys"
                                    ? "border-blue-500 text-blue-500 font-semibold"
                                    : "border-transparent hover:text-blue-500"
                            }`}
                        >
                            <FaPlus className="text-xs" />
                            <a href="#">{cat}</a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Footer */}
            <div id="sidebar-footer" className="mt-auto">
                
                <span id="footer-brand" className="font-bold text-gray-400">Baby Shop Sejahtera</span>
                <p id="footer-copyright" className="font-light text-gray-400">&copy; 2025 All Right Reserved</p>
            </div>
        </div>
    );
}
