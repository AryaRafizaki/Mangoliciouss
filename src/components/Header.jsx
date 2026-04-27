import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function HeaderGuest() {
  return (
    <header className="w-full flex items-center justify-between px-8 py-6 text-white-600 bg-orange-500 shadow-md fixed top-0 left-0 z-10">
      {/* Kiri - Nama Brand */}
      <div className="flex-shrink-0">
        <h1 className="text-2xl md:text-3xl font-bold text-white-500 tracking-wide">
          Mango<span className="text-yellow-500">liciouss</span>
        </h1>
      </div>

      {/* Tengah - Menu Navigasi */}
      <nav className="absolute left-1/2 transform -translate-x-1/2 flex space-x-6 text-sm font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-grey-900 font-bold" : "hover:text-grey-400"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/Shop"
          className={({ isActive }) =>
            isActive ? "text-grey-900 font-bold" : "hover:text-grey-400"
          }
        >
          Produk
        </NavLink>
        <NavLink
          to="/About"
          className={({ isActive }) =>
            isActive ? "text-grey-900 font-bold" : "hover:text-grey-400"
          }
        >
          About
        </NavLink>
        {/* <NavLink
          to="/Ulasan"
          className={({ isActive }) =>
            isActive ? "text-pink-600 font-bold" : "hover:text-pink-400"
          }
        >
          Ulasan
        </NavLink> */}
        {/* <NavLink
          to="/Testimonial"
          className={({ isActive }) =>
            isActive ? "text-grey-900 font-bold" : "hover:text-grey-400"
          }
        >
          Testimonial
        </NavLink> */}
      </nav>

      {/* Kanan - Icon Keranjang */}
      <div className="flex items-center space-x-3">
        <Link to="/Keranjang" className="relative">
          <svg
            className="w-6 h-6 text-grey-500 hover:text-grey-600 transition"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.3 5.2a1 1 0 00.98 1.3h12.44a1 1 0 00.98-1.3L17 13M7 13l10 0M9 21h.01M15 21h.01"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}
