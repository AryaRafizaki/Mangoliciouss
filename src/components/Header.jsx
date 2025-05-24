import { FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";
import { Link, NavLink } from "react-router-dom";



export default function Header() {
  const menuClass = ({ isActive }) =>
    `flex cursor-pointer items-center rounded-xl p-4  space-x-2
        ${isActive ?
      "text-hijau bg-green-200 font-extrabold" :
      "text-gray-600 hover:text-hijau hover:bg-green-200 hover:font-extrabold"
    }`
  return (

    <header className="w-full border-b">
     

      {/* Middle Bar */}
      <div className="bg-blue-100 flex items-center justify-between px-6 py-3">
        {/* Search */}
        <div className="flex-1 max-w-sm">
          <input
            type="text"
            placeholder="Search"
            className="w-full border rounded-full px-4 py-2 text-sm"
          />
        </div>

        {/* Logo */}
        <div className="flex-1 text-center">
          <h1 className="text-xl font-bold text-purple-700">🧸 Kidify</h1>
        </div>

        {/* Icons */}
        <div className="flex-1 flex justify-end gap-6 text-gray-700 text-lg">
          <button>🔍</button>
          <button>👤 </button>
          <button>🤍</button>
          <button className="relative">
            🛒
            <span className="absolute -top-2 -right-2 text-xs bg-purple-500 text-white rounded-full w-5 h-5 flex items-center justify-center">2</span>
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="bg-blue-100 text-sm font-semibold text-gray-700 border-t">
        <ul className="flex justify-center space-x-6 py-2">
          <NavLink to="/" className={menuClass}>home</NavLink>
          <NavLink to="/Shop" className={menuClass}>shop</NavLink>
          <NavLink to="/About" className={menuClass}>about</NavLink>
          <NavLink to="/Contact" className={menuClass}>contact</NavLink>

        </ul>
      </nav>
    </header>
  );
}
